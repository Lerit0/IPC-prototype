import { Navigate, useNavigate } from 'react-router-dom'
import { Phone, Siren } from 'lucide-react'
import Screen from '../../components/Screen.jsx'
import TriageReport from '../../components/TriageReport.jsx'
import { useSettings } from '../../context/SettingsContext.jsx'
import { useSession } from '../../context/SessionContext.jsx'

// Life-threatening outcome: one large button to call 112. The call screen asks for
// confirmation before dialling, so the call is never started without the user's consent.
export default function Emergency() {
  const { t } = useSettings()
  const { triage } = useSession()
  const navigate = useNavigate()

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
        <p className="small">{t('emergency.confirmNote')}</p>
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
