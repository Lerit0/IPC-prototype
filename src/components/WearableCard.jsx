import { useEffect, useRef, useState } from 'react'
import { CircleCheck, HeartPulse, LoaderCircle, Watch } from 'lucide-react'
import { useSettings } from '../context/SettingsContext.jsx'

const sample = { bpm: 92, spo2: 98, at: '09:38' }

// Optional vital-sign import from a paired smartwatch. Removable, since it's the user's data.
export default function WearableCard({ vitals, onChange }) {
  const { t } = useSettings()
  const [connecting, setConnecting] = useState(false)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  function importVitals() {
    setConnecting(true)
    timer.current = setTimeout(() => {
      setConnecting(false)
      onChange(sample)
    }, 1600)
  }

  if (vitals) {
    return (
      <section className="card wearable" aria-labelledby="vitals-title">
        <div className="row row--between">
          <h2 id="vitals-title" className="eyebrow">{t('triage.vitalsTitle')}</h2>
          <span className="badge badge--ok"><CircleCheck size={14} aria-hidden="true" /> {t('triage.imported')}</span>
        </div>
        <div className="vitals">
          <div className="vital">
            <strong>{vitals.bpm}</strong>
            <span>{t('triage.bpm')}</span>
          </div>
          <div className="vital">
            <strong>{vitals.spo2}%</strong>
            <span>{t('triage.spo2')}</span>
          </div>
        </div>
        <div className="row row--between small muted">
          <span>{t('triage.measuredAt', { time: vitals.at })}</span>
          <button className="btn btn--ghost" onClick={() => onChange(null)}>{t('triage.remove')}</button>
        </div>
      </section>
    )
  }

  return (
    <section className="card wearable" aria-labelledby="vitals-title">
      <div className="row">
        <span className="icon-bubble"><Watch size={22} aria-hidden="true" /></span>
        <div className="grow">
          <h2 id="vitals-title" className="title-l" style={{ fontSize: 'var(--fs-m)' }}>{t('triage.vitalsCta')}</h2>
          <p className="small muted">{t('triage.vitalsText')}</p>
        </div>
      </div>
      <button className="btn btn--secondary btn--block" onClick={importVitals} disabled={connecting}>
        {connecting ? (
          <><LoaderCircle size={18} className="spin" aria-hidden="true" /> {t('triage.connecting')}</>
        ) : (
          <><HeartPulse size={18} aria-hidden="true" /> {t('triage.importVitals')}</>
        )}
      </button>
    </section>
  )
}
