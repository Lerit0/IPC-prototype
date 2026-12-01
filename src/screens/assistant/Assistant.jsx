import { useEffect, useRef, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { ClipboardList, Keyboard, Phone, Send, Undo2, Volume2, VolumeX } from 'lucide-react'
import Screen from '../../components/Screen.jsx'
import AIBadge from '../../components/AIBadge.jsx'
import VoiceInputButton from '../../components/VoiceInputButton.jsx'
import { ClinicalSummary } from '../../components/AnswerInput.jsx'
import { useSettings } from '../../context/SettingsContext.jsx'
import { useSession } from '../../context/SessionContext.jsx'
import { buildQuestions, decideOutcome, essentialCount } from '../../data/questions.js'
import { outcomeRoutes } from '../../data/outcomes.js'
import { hasRedFlag, parseSymptoms, symptoms } from '../../data/symptoms.js'
import {
  acknowledge,
  detectIntent,
  fillOthers,
  findTopic,
  isGreeting,
  isThanks,
  matchAnswer,
  matchConfirm,
  matchConfirmSend,
  matchSummary,
  sampleAnswers,
} from '../../data/assistant.js'
import { formatAnswer } from '../../data/format.js'

// Voice assistant: the same triage as the questionnaire (same questions, answers and
// outcomes), held as a spoken conversation. Every message is also shown as a caption, so
// it can be re-read, and quick-reply chips or the keyboard work when speaking doesn't.
// Beyond answering, it understands requests such as "go back", "repeat", "what do you mean?",
// "how much is left?" or "I want to talk to a nurse", and it confirms before sending.

let lastId = 0
const bot = (props) => ({ id: ++lastId, from: 'bot', ...props })
const user = (text) => ({ id: ++lastId, from: 'user', text })

const historyChanges = {
  id: 'history_changes',
  type: 'open',
  title: { pt: 'O que mudou? Por exemplo, uma nova medicação.', en: 'What changed? For example, a new medication.' },
}

const askMessage = (q, extra = {}) => bot({ question: q, ai: q.adaptive, clinical: q.type === 'confirm', ...extra })

// Opening of the conversation. A description brought from Sintomas or the questionnaire is
// checked straight away instead of being asked again.
function opening(description) {
  const greeting = bot({ key: 'assistant.greeting' })
  if (!description.trim()) return { messages: [greeting, bot({ key: 'assistant.askDescribe' })], stage: { type: 'describe' } }

  const found = parseSymptoms(description)
  const before = bot({ key: 'assistant.fromBefore', vars: { text: description } })
  if (hasRedFlag(found)) return { messages: [greeting, before, bot({ key: 'assistant.urgent' })], stage: { type: 'done' }, urgent: true }
  if (!found.length) return { messages: [greeting, before, bot({ key: 'assistant.notUnderstood' })], stage: { type: 'describe' } }
  return {
    messages: [greeting, before, bot({ key: 'assistant.understood', symptoms: found.map((s) => s.id), duration: found[0].duration })],
    stage: { type: 'confirm' },
  }
}

export default function Assistant() {
  const { t, lang, speak, stopSpeaking } = useSettings()
  const { triage, updateTriage } = useSession()
  const navigate = useNavigate()

  const [start] = useState(() => opening(triage.description))
  const [messages, setMessages] = useState(start.messages)
  const [stage, setStage] = useState(start.stage)
  const [description, setDescription] = useState(triage.description)
  const [answers, setAnswers] = useState(triage.answers)
  const [prefilled, setPrefilled] = useState(triage.prefilled)
  const [trail, setTrail] = useState([]) // indexes of the questions the user answered, in order
  const [misses, setMisses] = useState(0) // replies not understood in a row
  const [thinking, setThinking] = useState(false)
  const [voiceOn, setVoiceOn] = useState(true)
  const [typing, setTyping] = useState(false)
  const [draft, setDraft] = useState('')

  const endRef = useRef(null)
  const spokenRef = useRef(new Set())
  const handleRef = useRef(null)
  const timersRef = useRef([])
  const queueRef = useRef({ end: 0, pending: 0 })
  const turnRef = useRef(0)

  const questions = buildQuestions(description)
  const current = stage.type === 'question' ? questions[stage.index] : stage.type === 'extra' ? historyChanges : null

  function sinceText(duration) {
    if (!duration) return ''
    if (duration.days === 0) return t('assistant.sinceToday')
    if (duration.days === 1) return t('assistant.sinceYesterday')
    return t('assistant.sinceDays', { n: duration.days })
  }

  const optionList = (q) => (q.options ?? []).map((o) => `«${o[lang]}»`).join(', ')

  function mainText(m) {
    if (m.question) return `${m.question.title[lang]} ${m.question.help?.[lang] ?? ''}`.trim()
    if (m.explainOf) {
      const q = m.explainOf
      const how = q.type === 'scale' ? t('assistant.explainScale') : t('assistant.explainOptions', { options: optionList(q) })
      return `${q.help?.[lang] ?? ''} ${how}`.trim()
    }
    const vars = { ...m.vars }
    if (m.symptoms) {
      const since = sinceText(m.duration)
      vars.list = m.symptoms.map((id) => symptoms[id][lang].toLowerCase()).join(', ') + (since ? `, ${since}` : '')
    }
    if (m.addedSymptoms) vars.added = m.addedSymptoms.map((id) => symptoms[id][lang].toLowerCase()).join(', ')
    if (m.answerOf) {
      vars.answer = formatAnswer(m.answerOf.question, m.answerOf.value, lang, t)
      vars.question = m.answerOf.question.title[lang]
    }
    if (m.optionsOf) vars.options = optionList(m.optionsOf)
    return t(m.key, vars)
  }
  const leadText = (m) => (m.lead ? t(m.lead.key, m.lead.vars) : '')
  const textOf = (m) => `${leadText(m)} ${mainText(m)}`.trim()

  // Read new assistant messages aloud and keep the latest message in view.
  useEffect(() => {
    const fresh = messages.filter((m) => m.from === 'bot' && !spokenRef.current.has(m.id))
    fresh.forEach((m) => spokenRef.current.add(m.id))
    if (voiceOn && fresh.length) speak(fresh.map(textOf).join(' '))
  }, [messages]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, thinking])

  // Leaving the screen stops the voice and any pending reply. (Resetting the spoken set lets
  // React's dev double-mount read the opening again.)
  useEffect(() => () => {
    stopSpeaking()
    timersRef.current.forEach(clearTimeout)
    spokenRef.current = new Set()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // A red flag in a description brought from elsewhere: decide right away.
  useEffect(() => {
    if (start.urgent && !triage.submitted) sync({ result: decideOutcome(triage) })
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // After an urgent message, give the user a moment to read it, then show the outcome.
  useEffect(() => {
    if (stage.type !== 'done') return
    const id = setTimeout(() => navigate('/triagem/analise'), 3500)
    return () => clearTimeout(id)
  }, [stage.type]) // eslint-disable-line react-hooks/exhaustive-deps

  const push = (...msgs) => setMessages((list) => [...list, ...msgs])
  const sync = (patch) => updateTriage({ method: 'voice', ...patch })

  // The assistant "types" for a moment before answering, longer for longer replies. Replies
  // are queued so they always arrive in order.
  function say(...msgs) {
    const now = Date.now()
    const length = msgs.reduce((n, m) => n + textOf(m).length, 0)
    const busy = queueRef.current.end > now
    const delay = busy ? 350 : Math.min(1500, 450 + length * 6)
    const at = Math.max(now, queueRef.current.end) + delay
    queueRef.current.end = at
    queueRef.current.pending += 1
    setThinking(true)
    timersRef.current.push(
      setTimeout(() => {
        push(...msgs)
        queueRef.current.pending -= 1
        if (!queueRef.current.pending) setThinking(false)
      }, at - now),
    )
  }

  // Red flag or breathing difficulty: stop asking and go straight to the 112 outcome.
  function urgent(desc, nextAnswers) {
    const result = decideOutcome({ ...triage, description: desc, answers: nextAnswers })
    setAnswers(nextAnswers)
    sync({ description: desc, answers: nextAnswers, result })
    setStage({ type: 'done' })
    say(bot({ key: 'assistant.urgent' }))
  }

  function processDescription(text) {
    const found = parseSymptoms(text)
    if (hasRedFlag(found)) return urgent(text, answers)
    if (!found.length) {
      const intent = detectIntent(text)
      if (intent === 'human') say(humanMessage())
      else if (intent === 'help') say(bot({ key: 'assistant.describeHelp' }))
      else if (isGreeting(text)) say(bot({ key: 'assistant.helloDescribe' }))
      else say(bot({ key: 'assistant.notUnderstood' }))
      return setStage({ type: 'describe' })
    }
    setDescription(text)
    sync({ description: text })
    say(bot({ key: 'assistant.understood', symptoms: found.map((s) => s.id), duration: found[0].duration }))
    setStage({ type: 'confirm' })
  }

  // Ask the next question that still needs an answer; answers already known (from the
  // description or said in passing) are stated instead of asked.
  function advance(from, ans, pre, desc, lead = null, before = []) {
    const list = buildQuestions(desc)
    const out = [...before]
    let a = ans
    let p = pre
    let next = null
    for (let i = from; i < list.length; i++) {
      const q = list[i]
      if (a[q.id] !== undefined) continue
      const guess = q.prefill?.({ description: desc })
      if (guess !== undefined) {
        a = { ...a, [q.id]: guess }
        p = { ...p, [q.id]: true }
        out.push(bot({ key: 'assistant.prefilled', answerOf: { question: q, value: guess } }))
        continue
      }
      if (i === essentialCount) out.push(bot({ key: 'assistant.adaptiveIntro' }))
      out.push(askMessage(q))
      next = i
      break
    }
    if (next === null) out.push(bot({ key: 'assistant.summary' }))
    if (lead) out[0] = { ...out[0], lead }
    setAnswers(a)
    setPrefilled(p)
    setMisses(0)
    sync({ answers: a, prefilled: p })
    setStage(next === null ? { type: 'summary' } : { type: 'question', index: next })
    say(...out)
  }

  // Reopen an answered question (to change it before sending).
  function reopen(i, leadKey) {
    const q = questions[i]
    const previous = formatAnswer(q, answers[q.id], lang, t)
    const rest = { ...answers }
    delete rest[q.id]
    if (q.id === 'history') delete rest.history_changes
    const p = { ...prefilled, [q.id]: false }
    setAnswers(rest)
    setPrefilled(p)
    sync({ answers: rest, prefilled: p })
    setTrail((tr) => tr.filter((x) => x !== i))
    setMisses(0)
    setStage({ type: 'question', index: i })
    say(askMessage(q, { lead: { key: leadKey, vars: { answer: previous } } }))
  }

  function goBack() {
    const last = trail[trail.length - 1]
    if (last === undefined) return say(bot({ key: 'assistant.nothingToUndo' }))
    reopen(last, 'assistant.goingBack')
  }

  function answer(q, value, said) {
    push(user(said))
    const a = { ...answers, [q.id]: value }
    const p = { ...prefilled, [q.id]: false }
    if (q.emergency?.(value)) return urgent(description, a)
    if (q.type === 'open' && value && hasRedFlag(parseSymptoms(value))) return urgent(`${description}. ${value}`, a)
    const index = stage.index
    setTrail((tr) => [...tr.filter((x) => x !== index), index])
    if (q.id === 'history' && value === 'changed') {
      setAnswers(a)
      setPrefilled(p)
      setMisses(0)
      sync({ answers: a, prefilled: p })
      say(bot({ question: historyChanges, lead: { key: 'assistant.ack.ok' } }))
      return setStage({ type: 'extra', index })
    }
    // Other questions the same sentence already answered ("8, e tenho febre alta desde ontem").
    const filled = q.type === 'open' ? [] : fillOthers(said, questions, a, q.id)
    const all = filled.reduce((acc, f) => ({ ...acc, [f.question.id]: f.value }), a)
    const noted = filled.map((f) => bot({ key: 'assistant.alsoNoted', answerOf: f }))
    advance(index + 1, all, p, description, acknowledge(q, value, turnRef.current++), noted)
  }

  function saveChanges(text, said) {
    push(user(said))
    advance(stage.index + 1, { ...answers, history_changes: text }, prefilled, description, text ? { key: 'assistant.ack.thanks' } : null)
  }

  function askSend() {
    setStage({ type: 'confirmSend' })
    say(bot({ key: 'assistant.confirmSend' }))
  }

  function submit() {
    stopSpeaking()
    sync({ result: decideOutcome({ ...triage, description, answers }) })
    navigate('/triagem/analise')
  }

  function review() {
    stopSpeaking()
    navigate('/triagem/rever')
  }

  const humanMessage = () => bot({ key: 'assistant.human', action: { to: '/chamada/sns24', labelKey: 'assistant.callSns24' } })

  function remaining() {
    return questions.filter((q) => answers[q.id] === undefined).length
  }

  // Requests that aren't answers. Returns true when handled.
  function handleIntent(intent) {
    switch (intent) {
      case 'back':
        goBack()
        return true
      case 'repeat':
        if (current) say({ ...askMessage(current), lead: { key: 'assistant.repeatLead' } })
        return Boolean(current)
      case 'help':
        if (current) say(bot({ explainOf: current }))
        return Boolean(current)
      case 'progress': {
        const n = remaining()
        say(bot({ key: n <= 1 ? 'assistant.progressLast' : 'assistant.progress', vars: { n } }))
        return true
      }
      case 'human':
        say(humanMessage())
        return true
      case 'worried':
        say(bot({ key: 'assistant.reassure' }))
        return true
      default:
        return false
    }
  }

  function miss() {
    const n = misses + 1
    setMisses(n)
    if (n >= 2) return say(bot({ explainOf: current, lead: { key: 'assistant.sorryAgain' } }))
    say(bot({ key: current.type === 'scale' ? 'assistant.sorryScale' : 'assistant.sorryOptions', optionsOf: current }))
  }

  // Free speech or typed text, interpreted according to where the conversation is.
  function handleInput(raw) {
    const said = raw.trim()
    if (!said) return
    const intent = detectIntent(said)
    switch (stage.type) {
      case 'describe':
        push(user(said))
        return processDescription(said)
      case 'confirm': {
        push(user(said))
        const found = parseSymptoms(said)
        if (hasRedFlag(found)) return urgent(`${description}. ${said}`, answers)
        // "Sim, e também tenho tosse": add what's new and check again.
        const known = parseSymptoms(description).map((s) => s.id)
        const added = found.filter((s) => !known.includes(s.id)).map((s) => s.id)
        if (added.length) {
          const desc = `${description.trim().replace(/[.!]?$/, '.')} ${said}`
          const all = parseSymptoms(desc)
          setDescription(desc)
          sync({ description: desc })
          return say(bot({ key: 'assistant.added', addedSymptoms: added, symptoms: all.map((s) => s.id), duration: all[0].duration }))
        }
        const v = matchConfirm(said)
        if (v === 'yes') return advance(0, answers, prefilled, description, { key: 'assistant.ack.great' })
        if (v === 'no') {
          say(bot({ key: 'assistant.askAgain' }))
          return setStage({ type: 'describe' })
        }
        return say(bot({ key: 'assistant.sorryConfirm' }))
      }
      case 'question': {
        if (current.type === 'open') {
          if (intent === 'back') {
            push(user(said))
            return goBack()
          }
          return answer(current, said, said)
        }
        if (current.id !== 'breathing' && hasRedFlag(parseSymptoms(said))) {
          push(user(said))
          return urgent(`${description}. ${said}`, answers)
        }
        // "Go back", "repeat" and "what do you mean?" come before the answer ("não percebi"
        // would otherwise read as "não"); for the others, an answer in the same sentence wins.
        const answerFirst = !intent || ['worried', 'human', 'progress', 'change'].includes(intent)
        if (intent === 'change') {
          const i = findTopic(said, questions)
          if (i !== -1 && i !== stage.index && answers[questions[i].id] !== undefined) {
            push(user(said))
            return reopen(i, 'assistant.reopen')
          }
        }
        const v = matchAnswer(current, said)
        if (answerFirst && v !== undefined) return answer(current, v, said)
        push(user(said))
        if (intent && intent !== 'change' && handleIntent(intent)) return
        if (intent === 'change' && trail.length) return goBack()
        if (isThanks(said)) return say({ ...askMessage(current), lead: { key: 'assistant.welcome' } })
        if (isGreeting(said)) return say({ ...askMessage(current), lead: { key: 'assistant.hello' } })
        return miss()
      }
      case 'extra':
        if (intent === 'back') {
          push(user(said))
          return goBack()
        }
        if (hasRedFlag(parseSymptoms(said))) {
          push(user(said))
          return urgent(`${description}. ${said}`, { ...answers, history_changes: said })
        }
        return saveChanges(said, said)
      case 'summary': {
        push(user(said))
        if (intent === 'back') return goBack()
        if (intent === 'change') {
          const i = findTopic(said, questions)
          if (i !== -1 && answers[questions[i].id] !== undefined) return reopen(i, 'assistant.reopen')
          return goBack()
        }
        if (intent === 'human') return say(humanMessage())
        if (intent === 'progress') return say(bot({ key: 'assistant.progressDone' }))
        const v = matchSummary(said)
        if (v === 'send') return askSend()
        if (v === 'review') return review()
        return say(bot({ key: 'assistant.sorrySummary' }))
      }
      case 'confirmSend': {
        push(user(said))
        const v = matchConfirmSend(said)
        if (v === 'send') return submit()
        if (v === 'cancel') {
          setStage({ type: 'summary' })
          return say(bot({ key: 'assistant.notSent' }))
        }
        return say(bot({ key: 'assistant.sorryConfirmSend' }))
      }
      default:
    }
  }
  handleRef.current = handleInput

  function undo() {
    push(user(t('assistant.undo')))
    goBack()
  }

  function toQuestionnaire() {
    stopSpeaking()
    updateTriage({ method: 'questionnaire', description, answers, prefilled })
    if (!description.trim() || stage.type === 'describe' || stage.type === 'confirm') return navigate('/triagem')
    const i = questions.findIndex((q) => answers[q.id] === undefined)
    navigate(i === -1 ? '/triagem/rever' : `/triagem/pergunta/${i}`)
  }

  function fallbackFor() {
    if (stage.type === 'describe') return t('triage.voiceSample')
    if (stage.type === 'confirm') return t('assistant.sampleConfirm')
    if (stage.type === 'summary') return t('assistant.sampleSend')
    if (stage.type === 'confirmSend') return t('assistant.sendYes')
    if (current) return sampleAnswers[current.id]?.[lang] ?? current.options?.[0]?.[lang] ?? ''
    return ''
  }

  // A submitted triage is locked: show its result instead of reopening the conversation.
  if (triage.submitted) return <Navigate to={outcomeRoutes[triage.result.outcome]} replace />

  // Quick replies for the current step.
  let chips = null
  const canUndo = trail.length > 0 && (stage.type === 'question' || stage.type === 'extra' || stage.type === 'summary')
  if (stage.type === 'confirm') {
    chips = (
      <>
        <button className="reply" onClick={() => handleInput(t('assistant.confirmYes'))}>{t('assistant.confirmYes')}</button>
        <button className="reply" onClick={() => handleInput(t('assistant.confirmNo'))}>{t('assistant.confirmNo')}</button>
      </>
    )
  } else if (stage.type === 'summary') {
    chips = (
      <>
        <button className="reply reply--primary" onClick={() => handleInput(t('triage.submit'))}>{t('triage.submit')}</button>
        <button className="reply" onClick={review}>{t('assistant.reviewAnswers')}</button>
      </>
    )
  } else if (stage.type === 'confirmSend') {
    chips = (
      <>
        <button className="reply reply--primary" onClick={() => handleInput(t('assistant.sendYes'))}>{t('assistant.sendYes')}</button>
        <button className="reply" onClick={() => handleInput(t('assistant.sendNo'))}>{t('assistant.sendNo')}</button>
      </>
    )
  } else if (current?.type === 'scale') {
    chips = Array.from({ length: 11 }, (_, n) => (
      <button key={n} className="reply reply--num" onClick={() => answer(current, n, String(n))}>{n}</button>
    ))
  } else if (current?.type === 'open') {
    chips = (
      <button
        className="reply"
        onClick={() => (stage.type === 'extra' ? saveChanges('', t('assistant.skipped')) : answer(current, '', t('assistant.skipped')))}
      >
        {t('assistant.skip')}
      </button>
    )
  } else if (current) {
    chips = current.options.map((o) => (
      <button key={o.value} className="reply" onClick={() => answer(current, o.value, o[lang])}>{o[lang]}</button>
    ))
  }

  const active = stage.type !== 'done'

  return (
    <Screen
      header={{ title: t('assistant.title'), back: true }}
      bodyClassName="assistant"
      footer={
        active && (
          <div className="assistant-footer">
            {chips && !thinking && (
              <div className="stack" style={{ gap: 'var(--sp-2)' }}>
                <div className={`replies ${current?.type === 'scale' ? 'replies--scale' : ''}`} role="group" aria-label={t('assistant.quickReplies')}>
                  {chips}
                </div>
                {canUndo && (
                  <button className="reply reply--ghost" onClick={undo}>
                    <Undo2 size={16} aria-hidden="true" /> {t('assistant.undo')}
                  </button>
                )}
              </div>
            )}
            {typing && (
              <form
                className="assistant-type"
                onSubmit={(e) => {
                  e.preventDefault()
                  handleInput(draft)
                  setDraft('')
                }}
              >
                <input
                  autoFocus
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder={t('assistant.typePlaceholder')}
                  aria-label={t('assistant.typePlaceholder')}
                />
                <button className="icon-btn" type="submit" disabled={!draft.trim()} aria-label={t('assistant.send')}>
                  <Send size={22} />
                </button>
              </form>
            )}
            <div className="assistant-controls">
              <button
                className="round-btn"
                aria-pressed={typing}
                onClick={() => setTyping((v) => !v)}
                aria-label={t('assistant.type')}
              >
                <Keyboard size={22} aria-hidden="true" />
                <span>{t('assistant.typeShort')}</span>
              </button>
              <VoiceInputButton
                variant="large"
                onStart={stopSpeaking}
                onResult={(said) => handleRef.current(said)}
                fallbackText={fallbackFor()}
              />
              <button
                className="round-btn"
                aria-pressed={!voiceOn}
                onClick={() => {
                  if (voiceOn) stopSpeaking()
                  setVoiceOn((v) => !v)
                }}
                aria-label={voiceOn ? t('assistant.voiceOff') : t('assistant.voiceOn')}
              >
                {voiceOn ? <Volume2 size={22} aria-hidden="true" /> : <VolumeX size={22} aria-hidden="true" />}
                <span>{voiceOn ? t('assistant.voiceShortOn') : t('assistant.voiceShortOff')}</span>
              </button>
            </div>
          </div>
        )
      }
    >
      <div className="assistant__top">
        <AIBadge labelKey="assistant.aiLabel" />
        {active && (
          <button className="btn btn--ghost assistant__switch" onClick={toQuestionnaire}>
            <ClipboardList size={18} aria-hidden="true" /> {t('assistant.toQuestionnaire')}
          </button>
        )}
      </div>

      <ol className="chat" aria-live="polite">
        {messages.map((m) =>
          m.from === 'user' ? (
            <li key={m.id} className="bubble bubble--user">
              <span className="visually-hidden">{t('assistant.you')}: </span>
              {m.text}
            </li>
          ) : (
            <li key={m.id} className={`bubble bubble--bot ${m.question ? 'bubble--question' : ''}`}>
              {m.ai && <AIBadge />}
              {m.lead && <p className="bubble__lead">{leadText(m)}</p>}
              <p className={m.question ? 'bubble__question' : ''}>
                {m.question ? m.question.title[lang] : mainText(m)}
              </p>
              {m.question?.help && <p className="small muted">{m.question.help[lang]}</p>}
              {m.clinical && <ClinicalSummary />}
              {m.action && (
                <button className="btn btn--secondary bubble__action" onClick={() => navigate(m.action.to)}>
                  <Phone size={16} aria-hidden="true" /> {t(m.action.labelKey)}
                </button>
              )}
              <button className="bubble__replay" onClick={() => speak(textOf(m))} aria-label={t('assistant.replay')}>
                <Volume2 size={18} aria-hidden="true" />
              </button>
            </li>
          ),
        )}
        {thinking && (
          <li className="bubble bubble--bot bubble--typing" role="status">
            <span className="visually-hidden">{t('assistant.thinking')}</span>
            <span className="typing-dots" aria-hidden="true"><span /><span /><span /></span>
          </li>
        )}
      </ol>
      <div ref={endRef} />
    </Screen>
  )
}
