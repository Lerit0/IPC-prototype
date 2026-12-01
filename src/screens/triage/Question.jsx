import { useEffect } from 'react'
import { Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ArrowLeft, Wand2 } from 'lucide-react'
import Screen from '../../components/Screen.jsx'
import ProgressPhases from '../../components/ProgressPhases.jsx'
import AIBadge from '../../components/AIBadge.jsx'
import AnswerInput from '../../components/AnswerInput.jsx'
import { useSettings } from '../../context/SettingsContext.jsx'
import { useSession } from '../../context/SessionContext.jsx'
import { buildQuestions, decideOutcome, essentialCount } from '../../data/questions.js'
import { outcomeRoutes } from '../../data/outcomes.js'

export default function Question() {
  const index = Number(useParams().index)
  const [params] = useSearchParams()
  const fromReview = params.get('from') === 'review'
  const { t, lang, autoRead, speak } = useSettings()
  const { triage, updateTriage, setAnswer } = useSession()
  const navigate = useNavigate()

  const questions = buildQuestions(triage.description)
  const question = questions[index]
  const value = question ? triage.answers[question.id] : undefined
  const prefilled = question && triage.prefilled[question.id]

  // Good defaults: answer what we can from the description, and say so.
  useEffect(() => {
    if (!question?.prefill || value !== undefined) return
    const guess = question.prefill(triage)
    if (guess !== undefined) {
      updateTriage({
        answers: { ...triage.answers, [question.id]: guess },
        prefilled: { ...triage.prefilled, [question.id]: true },
      })
    }
  }, [question?.id]) // eslint-disable-line react-hooks/exhaustive-deps

  // Accessibility setting: read each new question aloud.
  useEffect(() => {
    if (autoRead && question) speak(`${question.title[lang]}. ${question.help?.[lang] ?? ''}`)
  }, [question?.id, autoRead]) // eslint-disable-line react-hooks/exhaustive-deps

  // Once submitted, the answers are locked: show the result instead.
  if (triage.submitted) return <Navigate to={outcomeRoutes[triage.result.outcome]} replace />
  if (!triage.description.trim()) return <Navigate to="/triagem" replace />
  if (!question) return <Navigate to="/triagem/rever" replace />

  const adaptive = Boolean(question.adaptive)
  const phase = adaptive ? 'adaptive' : 'essential'
  const progress = adaptive
    ? (index - essentialCount + 1) / (questions.length - essentialCount + 1)
    : (index + 1) / (essentialCount + 1)
  const answered = value !== undefined && value !== ''

  function change(next) {
    setAnswer(question.id, next)
    if (prefilled) updateTriage({ prefilled: { ...triage.prefilled, [question.id]: false } })
  }

  // Answers can be changed until the triage is submitted: go back one question at a time.
  function previous() {
    navigate(index > 0 ? `/triagem/pergunta/${index - 1}` : '/triagem')
  }

  function next() {
    if (question.emergency?.(value)) {
      updateTriage({ result: decideOutcome(triage) })
      navigate('/triagem/analise')
    } else if (fromReview) {
      navigate('/triagem/rever')
    } else {
      navigate(index + 1 < questions.length ? `/triagem/pergunta/${index + 1}` : '/triagem/rever')
    }
  }

  return (
    <Screen
      header={{ title: t('nav.triage'), back: true }}
      footer={
        <div className="stack" style={{ gap: 'var(--sp-2)' }}>
          {fromReview ? (
            <button className="btn btn--primary btn--block" disabled={!answered && !question.optional} onClick={next}>
              {t('triage.saveChange')}
            </button>
          ) : (
            <div className="nav-pair">
              <button className="btn btn--secondary" onClick={previous}>
                <ArrowLeft size={18} aria-hidden="true" /> {t('triage.previous')}
              </button>
              <button className="btn btn--primary" disabled={!answered && !question.optional} onClick={next}>
                {t('common.continue')}
              </button>
            </div>
          )}
          {question.optional && !answered && (
            <button className="btn btn--ghost btn--block" onClick={next}>{t('triage.skip')}</button>
          )}
        </div>
      }
    >
      <ProgressPhases phase={phase} value={progress} />
      {adaptive && <AIBadge />}
      <div className="stack" style={{ gap: 'var(--sp-2)' }}>
        <h2 className="title-xl" id="question-title">
          {question.title[lang]}
          {question.optional && <span className="optional"> · {t('triage.optional')}</span>}
        </h2>
        {question.help && <p className="muted">{question.help[lang]}</p>}
      </div>
      {prefilled && (
        <p className="prefill-note">
          <Wand2 size={16} aria-hidden="true" /> {t('triage.prefilled')}
        </p>
      )}
      <AnswerInput
        key={question.id}
        question={question}
        value={value}
        onChange={change}
        extra={triage.answers.history_changes}
        onExtraChange={(text) => setAnswer('history_changes', text)}
      />
    </Screen>
  )
}
