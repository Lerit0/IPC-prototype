import { useEffect, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { Phone, Siren } from 'lucide-react'
import Screen from '../../components/Screen.jsx'
import TriageReport from '../../components/TriageReport.jsx'
import { useSettings } from '../../context/SettingsContext.jsx'
import { useSession } from '../../context/SessionContext.jsx'

const AUTO_CALL_SECONDS = 10

// Life-threatening outcome: the system starts the 112 call itself, with a visible way to cancel.
export default function Emergency() {
  const { t } = useSettings()
  const { triage } = useSession()
  const navigate = useNavigate()
  const [seconds, setSeconds] = useState(AUTO_CALL_SECONDS)
  const [cancelled, setCancelled] = useState(false)

  useEffect(() => {
    if (cancelled || !triage.result) return
    if (seconds === 0) {
      navigate('/chamada/112')
      return
    }
    const id = setTimeout(() => setSeconds((s) => s - 1), 1000)
    return () => clearTimeout(id)
  }, [seconds, cancelled, navigate, triage.result])

  if (!triage.result) return <Navigate to="/triagem" replace />

  return (
    <Screen header={{ title: t('symptoms.resultTitle'), back: '/' }}>
      <section className="card card--urgent emergency" role="alert">
        <span className="emergency__icon"><Siren size={32} aria-hidden="true" /></span>
        <h2 className="title-xl">{t('emergency.title')}</h2>
        <p>{t('emergency.text')}</p>
        <button className="btn btn--danger btn--block btn--xl" onClick={() => navigate('/chamada/112')}>
          <Phone size={22} aria-hidden="true" /> {t('symptoms.call112')}
        </button>
        {!cancelled ? (
          <div className="stack" style={{ gap: 'var(--sp-2)', alignItems: 'center' }}>
            <p className="small" aria-live="polite"><strong>{t('emergency.autoCall', { s: seconds })}</strong></p>
            <span className="countdown"><span style={{ width: `${(seconds / AUTO_CALL_SECONDS) * 100}%` }} /></span>
            <button className="btn btn--ghost" onClick={() => setCancelled(true)}>{t('emergency.cancelAuto')}</button>
          </div>
        ) : (
          <p className="small">{t('emergency.cancelled')}</p>
        )}
      </section>

      <section className="card">
        <h2 className="title-l">{t('emergency.whileTitle')}</h2>
        <ul className="bullet-list">
          {t('emergency.whileList').map((item) => <li key={item}>{item}</li>)}
        </ul>
      </section>

      <TriageReport />
    </Screen>
  )
}
