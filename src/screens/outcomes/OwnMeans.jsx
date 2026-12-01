import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { MapPin, Navigation, QrCode } from 'lucide-react'
import Screen from '../../components/Screen.jsx'
import MapMock from '../../components/MapMock.jsx'
import TriageReport from '../../components/TriageReport.jsx'
import AdmissionCodeSheet from '../../components/AdmissionCodeSheet.jsx'
import { useSettings } from '../../context/SettingsContext.jsx'
import { useSession } from '../../context/SessionContext.jsx'
import { referral } from '../../data/referral.js'

// Feature 1, path 2A: directions, hand-off to the navigation app and the admission code.
export default function OwnMeans() {
  const { t, lang } = useSettings()
  const { triage } = useSession()
  const [showCode, setShowCode] = useState(false)

  if (!triage.result) return <Navigate to="/triagem" replace />

  return (
    <Screen header={{ title: t('ed.ownTitle'), back: true }}>
      <div className="stack" style={{ gap: 4 }}>
        <h2 className="title-xl">{referral.hospital}</h2>
        <p className="muted">{referral.distanceKm[lang]} · {t('ed.byCar', { min: referral.driveMin })}</p>
      </div>

      <div className="map-card">
        <MapMock label={t('ed.mapLabel', { hospital: referral.hospital })} />
        <p className="map-card__address">
          <MapPin size={16} aria-hidden="true" /> {referral.address}
        </p>
      </div>

      <a className="btn btn--primary btn--block btn--xl" href={referral.mapsUrl} target="_blank" rel="noreferrer">
        <Navigation size={20} aria-hidden="true" /> {t('ed.openGps')}
      </a>
      <button className="btn btn--secondary btn--block" onClick={() => setShowCode(true)}>
        <QrCode size={20} aria-hidden="true" /> {t('ed.showCode')}
      </button>

      <section className="card">
        <span className="eyebrow">{t('ed.onArrival')}</span>
        <p>{t('ed.onArrivalText')}</p>
      </section>

      <TriageReport />

      {showCode && (
        <AdmissionCodeSheet code={referral.admissionCode} hospital={referral.hospital} onClose={() => setShowCode(false)} />
      )}
    </Screen>
  )
}
