import { Navigate, useNavigate } from 'react-router-dom'
import { Ambulance, Car, ChevronRight, CircleCheck, Hospital, TriangleAlert } from 'lucide-react'
import Screen from '../../components/Screen.jsx'
import TriageReport from '../../components/TriageReport.jsx'
import { useSettings } from '../../context/SettingsContext.jsx'
import { useSession } from '../../context/SessionContext.jsx'
import { referral } from '../../data/referral.js'

// Feature 1, screen 1: the system has already referred the user; only one decision is left.
export default function EDReferral() {
  const { t, lang } = useSettings()
  const { triage, updateTriage } = useSession()
  const navigate = useNavigate()

  if (!triage.result) return <Navigate to="/triagem" replace />

  function choose(mode) {
    updateTriage({ transport: { mode } })
    navigate(mode === 'own' ? '/triagem/resultado/urgencia/meios-proprios' : '/triagem/resultado/urgencia/transporte')
  }

  return (
    <Screen header={{ title: t('symptoms.resultTitle'), back: '/' }}>
      <section className="card card--orange" aria-labelledby="ed-title">
        <span className="eyebrow row" style={{ gap: 6 }}>
          <TriangleAlert size={16} aria-hidden="true" /> {t('ed.priority')}
        </span>
        <h2 id="ed-title" className="title-xl">{t('ed.title')}</h2>
        <p>{t('ed.text')}</p>
        <div className="referred">
          <Hospital size={22} aria-hidden="true" />
          <div className="grow">
            <span className="eyebrow">{t('ed.referredTo')}</span>
            <strong>{referral.hospital}</strong>
            <span className="small muted">{referral.unit[lang]} · {referral.distanceKm[lang]}</span>
            <span className="referred__sent">
              <CircleCheck size={14} aria-hidden="true" /> {t('ed.reportSent')}
            </span>
          </div>
        </div>
      </section>

      <section className="card card--accent" aria-labelledby="how">
        <span className="eyebrow">{t('symptoms.nextEyebrow')}</span>
        <h2 id="how" className="title-l">{t('ed.howTitle')}</h2>
        <button className="choice-btn" onClick={() => choose('own')}>
          <Car size={26} aria-hidden="true" />
          <span className="grow">
            <strong>{t('ed.ownMeans')}</strong>
            <span>{t('ed.ownMeansHint', { min: referral.driveMin })}</span>
          </span>
          <ChevronRight aria-hidden="true" />
        </button>
        <button className="choice-btn" onClick={() => choose('ambulance')}>
          <Ambulance size={26} aria-hidden="true" />
          <span className="grow">
            <strong>{t('ed.needTransport')}</strong>
            <span>{t('ed.needTransportHint')}</span>
          </span>
          <ChevronRight aria-hidden="true" />
        </button>
        <p className="drive-warning">
          <TriangleAlert size={18} aria-hidden="true" /> {t('ed.driveWarning')}
        </p>
      </section>

      <TriageReport />
    </Screen>
  )
}
