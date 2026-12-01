import { Link, useNavigate } from 'react-router-dom'
import { AudioLines, ChevronRight, Clock, Phone, Search, Star } from 'lucide-react'
import Screen from '../../components/Screen.jsx'
import PriorityBadge from '../../components/PriorityBadge.jsx'
import { useSettings } from '../../context/SettingsContext.jsx'
import { useSession } from '../../context/SessionContext.jsx'
import { outcomeRoutes } from '../../data/outcomes.js'
import { formatDate } from '../../data/format.js'

function greetingKey() {
  const hour = new Date().getHours()
  if (hour < 12) return 'home.greetingMorning'
  if (hour < 20) return 'home.greetingAfternoon'
  return 'home.greetingEvening'
}

export default function Home() {
  const { t, lang } = useSettings()
  const { triage, resetTriage, pastTriages } = useSession()
  const navigate = useNavigate()
  const last = pastTriages[0]
  // Today's triage reopens its live result screen; older ones open their history entry.
  const lastLink = last && last.id === triage.savedId ? outcomeRoutes[last.result.outcome] : `/historico/${last?.id}`
  // Invite a review of the most recent past triage that hasn't been rated yet (not today's).
  const toRate = pastTriages.find((e) => e.date && !e.rating)

  return (
    <Screen header={{ title: t('app.name'), brand: true, showLang: true }}>
      <p className="title-l">{t(greetingKey())}</p>

      <section className="card card--brand home-hero" aria-labelledby="hero-title">
        <span className="eyebrow">{t('home.heroEyebrow')}</span>
        <h2 id="hero-title" className="title-xl">{t('home.heroTitle')}</h2>
        <p>{t('home.heroText')}</p>
        <button
          className="btn btn--primary btn--block"
          onClick={() => {
            resetTriage()
            navigate('/triagem')
          }}
        >
          {t('home.heroCta')}
        </button>
        <button
          className="btn btn--on-brand btn--block"
          onClick={() => {
            resetTriage({ method: 'voice' })
            navigate('/assistente')
          }}
        >
          <AudioLines size={18} aria-hidden="true" /> {t('home.heroVoice')}
        </button>
        <span className="home-hero__meta">
          <Clock size={16} aria-hidden="true" /> {t('home.heroMeta')}
        </span>
      </section>

      <Link to="/sintomas" className="card card--link">
        <div className="row">
          <span className="icon-bubble"><Search size={22} aria-hidden="true" /></span>
          <div className="grow">
            <h2 className="title-l">{t('home.symptomsTitle')}</h2>
            <p className="muted small">{t('home.symptomsText')}</p>
          </div>
          <ChevronRight aria-hidden="true" />
        </div>
      </Link>

      {last && (
        <Link to={lastLink} className="card card--link" aria-labelledby="last-title">
          <div className="row row--between">
            <span className="eyebrow">{t('home.lastEyebrow')}</span>
            <span className="small muted">{formatDate(last.date, lang, t)}</span>
          </div>
          <div className="row row--between">
            <h2 id="last-title" className="title-l">{last.result.condition[lang]}</h2>
            <PriorityBadge outcome={last.result.outcome} />
          </div>
        </Link>
      )}

      {toRate && (
        <Link to={`/historico/${toRate.id}#avaliar`} className="card card--link rate-invite">
          <div className="row">
            <span className="icon-bubble"><Star size={22} aria-hidden="true" /></span>
            <div className="grow">
              <h2 className="title-l" style={{ fontSize: 'var(--fs-m)' }}>
                {t('rating.inviteTitle', { date: formatDate(toRate.date, lang, t) })}
              </h2>
              <p className="small muted">{t('rating.inviteText')}</p>
            </div>
            <ChevronRight aria-hidden="true" />
          </div>
        </Link>
      )}

      <section className="stack" aria-labelledby="contacts-title">
        <h2 id="contacts-title" className="eyebrow">{t('home.contactsEyebrow')}</h2>
        <div className="emergency-strip">
          <button className="contact-btn contact-btn--urgent" onClick={() => navigate('/chamada/112')}>
            <span className="row" style={{ gap: 6 }}><Phone size={16} aria-hidden="true" /> {t('home.emergency')}</span>
            <strong>112</strong>
          </button>
          <button className="contact-btn" onClick={() => navigate('/chamada/sns24')}>
            <span className="row" style={{ gap: 6 }}><Phone size={16} aria-hidden="true" /> {t('home.sns24')}</span>
            <strong>808 24 24 24</strong>
          </button>
        </div>
      </section>
    </Screen>
  )
}
