import { Navigate, useParams } from 'react-router-dom'
import { BadgeCheck, CalendarClock, CircleCheck, CircleDot, TriangleAlert } from 'lucide-react'
import Screen from '../../components/Screen.jsx'
import NextStepCard from '../../components/NextStepCard.jsx'
import { useSettings } from '../../context/SettingsContext.jsx'
import { useSession } from '../../context/SessionContext.jsx'
import { findCause, symptoms } from '../../data/symptoms.js'

export default function CauseDetail() {
  const { id } = useParams()
  const { t, lang } = useSettings()
  const { search } = useSession()
  const cause = findCause(id)

  if (!cause) return <Navigate to="/sintomas" replace />
  const userIds = search.symptoms.map((s) => s.id)

  return (
    <Screen header={{ title: cause.name[lang], back: true }}>
      <div className="stack" style={{ gap: 'var(--sp-2)' }}>
        <div className="row" style={{ gap: 'var(--sp-2)', flexWrap: 'wrap' }}>
          <span className="badge">{t(`symptoms.freq.${cause.frequency}`)}</span>
          <span className="row small muted" style={{ gap: 4 }}>
            <CalendarClock size={16} aria-hidden="true" /> {cause.recovery[lang]}
          </span>
        </div>
        <p>{cause.description[lang]}</p>
      </div>

      <section className="card" aria-labelledby="usual">
        <h2 id="usual" className="title-l">{t('symptoms.usualSymptoms')}</h2>
        <ul className="check-list">
          {cause.symptoms.map((sid) => {
            const has = userIds.includes(sid)
            return (
              <li key={sid} className={has ? 'has' : ''}>
                {has ? <CircleCheck size={20} aria-hidden="true" /> : <CircleDot size={20} aria-hidden="true" />}
                <span>{symptoms[sid][lang]}</span>
                {has && <span className="visually-hidden">({t('symptoms.youHaveIt')})</span>}
              </li>
            )
          })}
        </ul>
        <p className="small muted">{t('symptoms.legend')}</p>
      </section>

      <section className="card" aria-labelledby="home-care">
        <h2 id="home-care" className="title-l">{t('symptoms.homeCare')}</h2>
        <ul className="bullet-list">
          {cause.homeCare[lang].map((item) => <li key={item}>{item}</li>)}
        </ul>
      </section>

      <section className="card card--warn" aria-labelledby="seek-help">
        <h2 id="seek-help" className="title-l row" style={{ gap: 'var(--sp-2)' }}>
          <TriangleAlert size={22} color="var(--c-warn)" aria-hidden="true" /> {t('symptoms.seekHelp')}
        </h2>
        <ul className="bullet-list">
          {cause.seekHelp[lang].map((item) => <li key={item}>{item}</li>)}
        </ul>
      </section>

      <p className="source">
        <BadgeCheck size={16} aria-hidden="true" /> {t('symptoms.source')}
      </p>

      <NextStepCard />
    </Screen>
  )
}
