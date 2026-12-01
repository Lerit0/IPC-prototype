import { Navigate, useNavigate } from 'react-router-dom'
import { BellRing, CircleCheck, Headset, Phone } from 'lucide-react'
import Screen from '../../components/Screen.jsx'
import TriageReport from '../../components/TriageReport.jsx'
import { useSettings } from '../../context/SettingsContext.jsx'
import { useSession } from '../../context/SessionContext.jsx'

// The system couldn't decide on its own: a professional of the matching specialty calls back,
// prioritised by severity, and already has the answers (no repeating, a persona pain point).
export default function Professional() {
  const { t, lang } = useSettings()
  const { triage } = useSession()
  const navigate = useNavigate()

  if (!triage.result) return <Navigate to="/triagem" replace />

  return (
    <Screen header={{ title: t('symptoms.resultTitle'), back: '/' }}>
      <section className="card card--brand card--yellow-edge" aria-labelledby="pro-title">
        <span className="eyebrow">{t('pro.eyebrow')}</span>
        <h2 id="pro-title" className="title-xl">{t('pro.title')}</h2>
        <p>{t('pro.text', { specialty: triage.result.specialty[lang] })}</p>
        <div className="queue">
          <div><strong>3.º</strong><span>{t('pro.position')}</span></div>
          <div><strong>~8 min</strong><span>{t('pro.wait')}</span></div>
        </div>
      </section>

      <section className="card">
        <p className="row" style={{ gap: 'var(--sp-2)', alignItems: 'flex-start' }}>
          <CircleCheck size={20} color="var(--c-ok)" style={{ flex: 'none' }} aria-hidden="true" /> {t('pro.noRepeat')}
        </p>
        <p className="row" style={{ gap: 'var(--sp-2)', alignItems: 'flex-start' }}>
          <BellRing size={20} color="var(--c-primary)" style={{ flex: 'none' }} aria-hidden="true" /> {t('pro.keepPhone')}
        </p>
        <p className="row" style={{ gap: 'var(--sp-2)', alignItems: 'flex-start' }}>
          <Headset size={20} color="var(--c-primary)" style={{ flex: 'none' }} aria-hidden="true" /> {t('pro.callerId')}
        </p>
      </section>

      <button className="btn btn--secondary btn--block" onClick={() => navigate('/chamada/sns24')}>
        <Phone size={18} aria-hidden="true" /> {t('pro.callNow')}
      </button>
      <p className="small muted" style={{ textAlign: 'center' }}>{t('pro.worse')}</p>

      <TriageReport />
    </Screen>
  )
}
