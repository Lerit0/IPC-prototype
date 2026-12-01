import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { Ambulance, CircleCheck, MapPin } from 'lucide-react'
import Screen from '../../components/Screen.jsx'
import MapMock from '../../components/MapMock.jsx'
import TriageReport from '../../components/TriageReport.jsx'
import { useSettings } from '../../context/SettingsContext.jsx'
import { useSession } from '../../context/SessionContext.jsx'
import { referral } from '../../data/referral.js'

function clock(ms) {
  return new Date(ms).toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' })
}

// Accelerated for test sessions: one ETA minute passes every 5 seconds, so the whole
// timeline (arrival, transport) can be observed in about a minute.
const SIM_MINUTE_MS = 5000

const checklistKeys = ['ed.prep1', 'ed.prep2', 'ed.prep3', 'ed.prep4']

// Feature 1, path 2B: confirm the pick-up address, then a live ETA (task 2 success = user can state it).
export default function Transport() {
  const { t } = useSettings()
  const { triage, updateTriage } = useSession()
  const [now, setNow] = useState(Date.now())
  const [checked, setChecked] = useState([])
  const requestedAt = triage.transport?.requestedAt

  useEffect(() => {
    if (!requestedAt) return
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [requestedAt])

  if (!triage.result) return <Navigate to="/triagem" replace />

  if (!requestedAt) {
    return (
      <Screen
        header={{ title: t('ed.transportTitle'), back: true }}
        footer={
          <button
            className="btn btn--primary btn--block"
            onClick={() => updateTriage({ transport: { mode: 'ambulance', requestedAt: Date.now() } })}
          >
            <Ambulance size={20} aria-hidden="true" /> {t('ed.confirmRequest')}
          </button>
        }
      >
        <h2 className="title-xl">{t('ed.confirmTitle')}</h2>
        <section className="card">
          <span className="eyebrow">{t('ed.pickup')}</span>
          <p className="row" style={{ gap: 'var(--sp-2)', fontWeight: 700 }}>
            <MapPin size={20} color="var(--c-primary)" aria-hidden="true" /> {referral.homeAddress}
          </p>
          <p className="small muted">{t('ed.pickupHint')}</p>
        </section>
        <p className="muted">{t('ed.confirmText', { hospital: referral.hospital })}</p>
      </Screen>
    )
  }

  const totalMs = referral.ambulance.etaMin * SIM_MINUTE_MS
  const elapsed = Math.min(now - requestedAt, totalMs)
  const minutesLeft = Math.max(0, Math.ceil((totalMs - elapsed) / SIM_MINUTE_MS))
  const arrived = minutesLeft === 0
  const arrivalClock = requestedAt + referral.ambulance.etaMin * 60_000
  const steps = [
    { key: 'ed.stepConfirmed', time: clock(requestedAt), done: true },
    { key: 'ed.stepOnTheWay', done: arrived, active: !arrived },
    { key: 'ed.stepArrived', done: false, active: arrived },
    { key: 'ed.stepHospital', done: false },
  ]

  return (
    <Screen header={{ title: t('ed.transportOnWay'), back: true }}>
      <section className="card eta" aria-live="polite">
        <span className="eyebrow">{arrived ? t('ed.arrivedEyebrow') : t('ed.etaEyebrow')}</span>
        <strong className="eta__value">{arrived ? t('ed.arrivedNow') : t('ed.minutes', { n: minutesLeft })}</strong>
        <span className="small muted">
          {t('ed.arrivesAt', { time: clock(arrivalClock) })} · {referral.ambulance.crew}
        </span>
      </section>

      <ol className="timeline">
        {steps.map((s) => (
          <li key={s.key} className={s.done ? 'done' : s.active ? 'active' : ''}>
            <span className="timeline__dot" aria-hidden="true">{s.done && <CircleCheck size={20} />}</span>
            <span>{t(s.key)}{s.time && ` · ${s.time}`}</span>
          </li>
        ))}
      </ol>

      <MapMock label={t('ed.ambulanceMap')} ambulance={elapsed / totalMs} />

      <section className="card" aria-labelledby="prep">
        <h2 id="prep" className="title-l">{t('ed.prepTitle')}</h2>
        {checklistKeys.map((key) => (
          <label key={key} className="check">
            <input
              type="checkbox"
              checked={checked.includes(key)}
              onChange={(e) => setChecked((c) => (e.target.checked ? [...c, key] : c.filter((k) => k !== key)))}
            />
            <span>{t(key)}</span>
          </label>
        ))}
      </section>

      <TriageReport />
    </Screen>
  )
}
