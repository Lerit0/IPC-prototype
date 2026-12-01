import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Lock, Pencil } from 'lucide-react'
import Screen from '../../components/Screen.jsx'
import { useSettings } from '../../context/SettingsContext.jsx'
import { useSession } from '../../context/SessionContext.jsx'
import { buildQuestions, decideOutcome } from '../../data/questions.js'
import { formatAnswer } from '../../data/format.js'

// Error prevention: one last look at every answer, each editable in place.
export default function Review() {
  const { t, lang } = useSettings()
  const { triage, updateTriage } = useSession()
  const navigate = useNavigate()

  if (!triage.description.trim()) return <Navigate to="/triagem" replace />
  const questions = buildQuestions(triage.description)

  function submit() {
    updateTriage({ result: decideOutcome(triage) })
    navigate('/triagem/analise')
  }

  return (
    <Screen
      header={{ title: t('triage.reviewTitle'), back: true }}
      footer={
        <div className="stack" style={{ gap: 'var(--sp-2)' }}>
          <button className="btn btn--primary btn--block" onClick={submit}>{t('triage.submit')}</button>
          <p className="disclaimer" style={{ justifyContent: 'center' }}>
            <Lock size={14} aria-hidden="true" /> {t('triage.privacy')}
          </p>
        </div>
      }
    >
      <p className="muted">{t('triage.reviewText')}</p>

      <section className="card review">
        <div className="review__item">
          <div className="grow">
            <span className="eyebrow">{t('triage.yourDescription')}</span>
            <p>{triage.description}</p>
          </div>
          <Link to="/triagem" className="review__edit" aria-label={t('triage.edit')}><Pencil size={18} /></Link>
        </div>
        {triage.vitals && (
          <div className="review__item">
            <div className="grow">
              <span className="eyebrow">{t('triage.vitalsTitle')}</span>
              <p>{triage.vitals.bpm} {t('triage.bpm')} · {triage.vitals.spo2}% {t('triage.spo2')}</p>
            </div>
          </div>
        )}
        {questions.map((q, i) => (
          <div className="review__item" key={q.id}>
            <div className="grow">
              <span className="eyebrow">{q.title[lang]}</span>
              <p>{formatAnswer(q, triage.answers[q.id], lang, t)}</p>
            </div>
            <Link to={`/triagem/pergunta/${i}?from=review`} className="review__edit" aria-label={`${t('triage.edit')}: ${q.title[lang]}`}>
              <Pencil size={18} />
            </Link>
          </div>
        ))}
      </section>
    </Screen>
  )
}
