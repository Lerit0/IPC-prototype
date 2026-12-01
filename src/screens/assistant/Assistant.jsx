import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ClipboardList, Keyboard, Send, Volume2, VolumeX } from 'lucide-react'
import Screen from '../../components/Screen.jsx'
import AIBadge from '../../components/AIBadge.jsx'
import VoiceInputButton from '../../components/VoiceInputButton.jsx'
import { ClinicalSummary } from '../../components/AnswerInput.jsx'
import { useSettings } from '../../context/SettingsContext.jsx'
import { useSession } from '../../context/SessionContext.jsx'
import { buildQuestions, decideOutcome, essentialCount } from '../../data/questions.js'
import { hasRedFlag, parseSymptoms, symptoms } from '../../data/symptoms.js'
import { matchAnswer, matchConfirm, matchSummary, sampleAnswers } from '../../data/assistant.js'
import { formatAnswer } from '../../data/format.js'

// Voice assistant: the same triage as the questionnaire (same questions, answers and
// outcomes), held as a spoken conversation. Every message is also shown as a caption, so
// it can be re-read, and quick-reply chips or the keyboard work when speaking doesn't.

let lastId = 0
const bot = (props) => ({ id: ++lastId, from: 'bot', ...props })
const user = (text) => ({ id: ++lastId, from: 'user', text })

const historyChanges = {
  id: 'history_changes',
  type: 'open',
  title: { pt: 'O que mudou? Por exemplo, uma nova medicação.', en: 'What changed? For example, a new medication.' },
}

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
    messages: [greeting, before, bot({ key: 'assistant.understood', symptoms: found.map((s) => s.id) })],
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
  const [voiceOn, setVoiceOn] = useState(true)
  const [typing, setTyping] = useState(false)
  const [draft, setDraft] = useState('')

  const endRef = useRef(null)
  const spokenRef = useRef(0)
  const handleRef = useRef(null)

  const questions = buildQuestions(description)
  const current = stage.type === 'question' ? questions[stage.index] : stage.type === 'extra' ? historyChanges : null

  function textOf(m) {
    if (m.question) return `${m.question.title[lang]} ${m.question.help?.[lang] ?? ''}`.trim()
    const vars = { ...m.vars }
    if (m.symptoms) vars.list = m.symptoms.map((id) => symptoms[id][lang].toLowerCase()).join(', ')
    if (m.answerOf) vars.answer = formatAnswer(m.answerOf.question, m.answerOf.value, lang, t)
    return t(m.key, vars)
  }

  // Read new assistant messages aloud and keep the latest message in view.
  useEffect(() => {
    const fresh = messages.filter((m) => m.from === 'bot' && m.id > spokenRef.current)
    spokenRef.current = messages[messages.length - 1]?.id ?? 0
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
    if (voiceOn && fresh.length) speak(fresh.map(textOf).join(' '))
  }, [messages]) // eslint-disable-line react-hooks/exhaustive-deps

  // Leaving the screen stops the voice. (Resetting the counter lets React's dev double-mount
  // read the opening again.)
  useEffect(() => () => {
    stopSpeaking()
    spokenRef.current = 0
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // A red flag in a description brought from elsewhere: decide right away.
  useEffect(() => {
    if (start.urgent) sync({ result: decideOutcome(triage) })
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // After an urgent message, give the user a moment to read it, then show the outcome.
  useEffect(() => {
    if (stage.type !== 'done') return
    const id = setTimeout(() => navigate('/triagem/analise'), 2500)
    return () => clearTimeout(id)
  }, [stage.type]) // eslint-disable-line react-hooks/exhaustive-deps

  const push = (...msgs) => setMessages((list) => [...list, ...msgs])
  const sync = (patch) => updateTriage({ method: 'voice', ...patch })

  // Red flag or breathing difficulty: stop asking and go straight to the 112 outcome.
  function urgent(desc, nextAnswers) {
    const result = decideOutcome({ ...triage, description: desc, answers: nextAnswers })
    sync({ description: desc, answers: nextAnswers, result })
    setStage({ type: 'done' })
    push(bot({ key: 'assistant.urgent' }))
  }

  function processDescription(text) {
    const found = parseSymptoms(text)
    if (hasRedFlag(found)) return urgent(text, answers)
    if (!found.length) {
      push(bot({ key: 'assistant.notUnderstood' }))
      return setStage({ type: 'describe' })
    }
    setDescription(text)
    sync({ description: text })
    push(bot({ key: 'assistant.understood', symptoms: found.map((s) => s.id) }))
    setStage({ type: 'confirm' })
  }

  // Ask the next question that still needs an answer; answers already known (from the
  // description) are stated instead of asked, like the pre-filled questionnaire answers.
  function advance(from, ans, pre, desc) {
    const list = buildQuestions(desc)
    const out = []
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
      out.push(bot({ question: q, ai: q.adaptive, clinical: q.type === 'confirm' }))
      next = i
      break
    }
    if (next === null) out.push(bot({ key: 'assistant.summary' }))
    setAnswers(a)
    setPrefilled(p)
    sync({ answers: a, prefilled: p })
    setStage(next === null ? { type: 'summary' } : { type: 'question', index: next })
    push(...out)
  }

  function answer(q, value, said) {
    push(user(said))
    const a = { ...answers, [q.id]: value }
    const p = { ...prefilled, [q.id]: false }
    if (q.emergency?.(value) || (q.type === 'open' && value && hasRedFlag(parseSymptoms(value)))) {
      setAnswers(a)
      return urgent(description, a)
    }
    if (q.id === 'history' && value === 'changed') {
      setAnswers(a)
      setPrefilled(p)
      sync({ answers: a, prefilled: p })
      push(bot({ question: historyChanges }))
      return setStage({ type: 'extra', index: stage.index })
    }
    advance(stage.index + 1, a, p, description)
  }

  function saveChanges(text, said) {
    push(user(said))
    advance(stage.index + 1, { ...answers, history_changes: text }, prefilled, description)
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

  // Free speech or typed text, interpreted according to where the conversation is.
  function handleInput(raw) {
    const said = raw.trim()
    if (!said) return
    switch (stage.type) {
      case 'describe':
        push(user(said))
        return processDescription(said)
      case 'confirm': {
        push(user(said))
        const v = matchConfirm(said)
        if (v === 'yes') return advance(0, answers, prefilled, description)
        if (v === 'no') {
          push(bot({ key: 'assistant.askAgain' }))
          return setStage({ type: 'describe' })
        }
        return push(bot({ key: 'assistant.sorryConfirm' }))
      }
      case 'question': {
        const v = matchAnswer(current, said)
        if (v === undefined) return push(user(said), bot({ key: 'assistant.sorry' }))
        return answer(current, v, said)
      }
      case 'extra':
        return saveChanges(said, said)
      case 'summary': {
        push(user(said))
        const v = matchSummary(said)
        if (v === 'send') return submit()
        if (v === 'review') return review()
        return push(bot({ key: 'assistant.sorrySummary' }))
      }
      default:
    }
  }
  handleRef.current = handleInput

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
    if (current) return sampleAnswers[current.id]?.[lang] ?? current.options?.[0]?.[lang] ?? ''
    return ''
  }

  // Quick replies for the current step.
  let chips = null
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
        <button className="reply reply--primary" onClick={submit}>{t('triage.submit')}</button>
        <button className="reply" onClick={review}>{t('assistant.reviewAnswers')}</button>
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
            {chips && (
              <div className={`replies ${current?.type === 'scale' ? 'replies--scale' : ''}`} role="group" aria-label={t('assistant.quickReplies')}>
                {chips}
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
              <p className={m.question ? 'bubble__question' : ''}>
                {m.question ? m.question.title[lang] : textOf(m)}
              </p>
              {m.question?.help && <p className="small muted">{m.question.help[lang]}</p>}
              {m.clinical && <ClinicalSummary />}
              <button className="bubble__replay" onClick={() => speak(textOf(m))} aria-label={t('assistant.replay')}>
                <Volume2 size={18} aria-hidden="true" />
              </button>
            </li>
          ),
        )}
      </ol>
      <div ref={endRef} />
    </Screen>
  )
}
