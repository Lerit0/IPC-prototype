import { useEffect, useState } from 'react'
import { Link, Navigate, useLocation, useParams } from 'react-router-dom'
import { ArrowRight, Building2, Car, FileText, Info, Share2, Ambulance } from 'lucide-react'
import Screen from '../../components/Screen.jsx'
import Sheet from '../../components/Sheet.jsx'
import ResultSummary from '../../components/ResultSummary.jsx'
import RatingScale from '../../components/RatingScale.jsx'
import { MethodLabel } from './History.jsx'
import { useSettings } from '../../context/SettingsContext.jsx'
import { useSession } from '../../context/SessionContext.jsx'
import { buildQuestions } from '../../data/questions.js'
import { formatAnswer, formatDate } from '../../data/format.js'
import { localized } from '../../data/history.js'
import { outcomeRoutes } from '../../data/outcomes.js'

export default function HistoryDetail() {
  const { id } = useParams()
  const { hash } = useLocation()
  const { t, lang } = useSettings()
  const { pastTriages, rateTriage, triage } = useSession()
  const [sharing, setSharing] = useState(false)
  const entry = pastTriages.find((e) => e.id === id)

  // Coming from the Home invitation: jump straight to the rating.
  useEffect(() => {
    if (hash === '#avaliar') document.getElementById('avaliar')?.scrollIntoView({ block: 'center' })
  }, [hash])

  if (!entry) return <Navigate to="/historico" replace />

  const description = localized(entry.description, lang)
  const questions = buildQuestions(localized(entry.description, 'pt')).filter((q) => entry.answers[q.id] !== undefined)
  const isCurrent = entry.id === triage.savedId

  return (
    <Screen header={{ title: formatDate(entry.date, lang, t), back: '/historico' }}>
      <section className="card">
        <ResultSummary result={entry.result} />
        <MethodLabel method={entry.method} />
      </section>

      {isCurrent && (
        <Link to={outcomeRoutes[entry.result.outcome]} className="btn btn--primary btn--block">
          {t('history.openResult')} <ArrowRight size={18} aria-hidden="true" />
        </Link>
      )}

      {(entry.hospital || entry.followUp) && (
        <section className="card" aria-labelledby="what-title">
          <h2 id="what-title" className="title-l">{t('history.whatHappened')}</h2>
          {entry.hospital && (
            <div className="referred" style={{ padding: 0 }}>
              <Building2 size={22} aria-hidden="true" />
              <div className="grow">
                <span className="eyebrow">{t('ed.referredTo')}</span>
                <strong>{entry.hospital}</strong>
                {entry.transport && (
                  <span className="row small muted" style={{ gap: 4 }}>
                    {entry.transport === 'own' ? <Car size={14} aria-hidden="true" /> : <Ambulance size={14} aria-hidden="true" />}
                    {entry.transport === 'own' ? t('ed.ownMeans') : t('ed.needTransport')}
                    {entry.admissionCode && ` · ${t('ed.codeTitle')} ${entry.admissionCode}`}
                  </span>
                )}
              </div>
            </div>
          )}
          {entry.followUp && <p>{localized(entry.followUp, lang)}</p>}
        </section>
      )}

      <section className="card review" aria-labelledby="answers-title">
        <div className="review__item">
          <div className="grow">
            <h2 id="answers-title" className="eyebrow">{t('triage.yourDescription')}</h2>
            <p>{description}</p>
          </div>
        </div>
        {entry.vitals && (
          <div className="review__item">
            <div className="grow">
              <span className="eyebrow">{t('triage.vitalsTitle')}</span>
              <p>{entry.vitals.bpm} {t('triage.bpm')} · {entry.vitals.spo2}% {t('triage.spo2')}</p>
            </div>
          </div>
        )}
        {questions.map((q) => (
          <div className="review__item" key={q.id}>
            <div className="grow">
              <span className="eyebrow">{q.title[lang]}</span>
              <p>{formatAnswer(q, entry.answers[q.id], lang, t)}</p>
            </div>
          </div>
        ))}
      </section>

      <button className="btn btn--secondary btn--block" onClick={() => setSharing(true)}>
        <Share2 size={18} aria-hidden="true" /> {t('history.share')}
      </button>

      <RatingScale key={entry.id} rating={entry.rating} onRate={(rating) => rateTriage(entry.id, rating)} />

      {sharing && (
        <Sheet title={t('history.shareTitle')} onClose={() => setSharing(false)}>
          <div className="row">
            <span className="icon-bubble"><FileText size={22} aria-hidden="true" /></span>
            <div className="grow">
              <strong>{t('history.fileName', { date: formatDate(entry.date, lang, t) })}</strong>
              <p className="small muted">PDF · 2 {t('history.pages')}</p>
            </div>
          </div>
          <p>{t('history.shareText')}</p>
          <p className="disclaimer"><Info size={14} aria-hidden="true" /> {t('history.shareSimulated')}</p>
          <button className="btn btn--primary btn--block" onClick={() => setSharing(false)}>
            {t('common.close')}
          </button>
        </Sheet>
      )}
    </Screen>
  )
}
