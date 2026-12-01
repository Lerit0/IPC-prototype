import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Info, MapPin, Mic, MicOff, Phone, PhoneOff, Volume2, X } from 'lucide-react'
import { useSettings } from '../../context/SettingsContext.jsx'

const services = {
  112: { number: '112', urgent: true, nameKey: 'call.name112', infoKey: 'call.locationShared', Icon: MapPin },
  sns24: { number: '808 24 24 24', urgent: false, nameKey: 'call.nameSns24', infoKey: 'call.sns24Info', Icon: Info },
}

function formatDuration(seconds) {
  const m = String(Math.floor(seconds / 60)).padStart(2, '0')
  const s = String(seconds % 60).padStart(2, '0')
  return `${m}:${s}`
}

// Never dials for real: test participants may be using their own phone.
// Every 112 / SNS 24 button in the app leads here, and nothing is dialled until the user
// confirms, so an accidental tap never starts a call.
export default function SimulatedCall() {
  const { service } = useParams()
  const navigate = useNavigate()
  const { t } = useSettings()
  const { number, urgent, nameKey, infoKey, Icon } = services[service] ?? services.sns24
  const [confirmed, setConfirmed] = useState(false)
  const [elapsed, setElapsed] = useState(-3)
  const [muted, setMuted] = useState(false)
  const [speaker, setSpeaker] = useState(false)

  useEffect(() => {
    if (!confirmed) return
    const id = setInterval(() => setElapsed((e) => e + 1), 1000)
    return () => clearInterval(id)
  }, [confirmed])

  const connected = elapsed >= 0

  if (!confirmed) {
    return (
      <div className={`call ${urgent ? 'call--urgent' : ''}`} role="alertdialog" aria-labelledby="call-confirm-title" aria-describedby="call-confirm-text">
        <span className="call__notice">{t('call.simulated')}</span>

        <div className="stack" style={{ alignItems: 'center' }}>
          <span className="call__icon"><Phone size={30} aria-hidden="true" /></span>
          <h1 id="call-confirm-title" className="call__confirm-title">{t('call.confirmTitle', { name: t(nameKey) })}</h1>
          <span className="call__number">{number}</span>
          <p id="call-confirm-text" className="call__status">{t(urgent ? 'call.confirm112' : 'call.confirmSns24')}</p>
        </div>

        <div className="call__confirm-actions">
          <button className="btn btn--block btn--xl call__go" onClick={() => setConfirmed(true)} autoFocus>
            <Phone size={22} aria-hidden="true" /> {t('call.confirmCall', { number })}
          </button>
          <button className="btn btn--block call__cancel" onClick={() => navigate(-1)}>
            <X size={20} aria-hidden="true" /> {t('call.cancel')}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className={`call ${urgent ? 'call--urgent' : ''}`}>
      <span className="call__notice">{t('call.simulated')}</span>

      <div className="stack" style={{ alignItems: 'center' }}>
        <span className="call__number">{number}</span>
        <span className="call__status" aria-live="polite">
          {connected ? `${t('call.connected')} · ${formatDuration(elapsed)}` : t('call.calling')}
        </span>
      </div>

      <p className="call__info">
        <Icon size={20} style={{ flex: 'none' }} aria-hidden="true" />
        {t(infoKey)}
      </p>

      <div className="stack" style={{ alignItems: 'center', gap: 32 }}>
        <div className="call__controls">
          <button className="call__ctrl" aria-pressed={muted} onClick={() => setMuted((m) => !m)}>
            <span>{muted ? <MicOff /> : <Mic />}</span>
            <span>{t('call.mute')}</span>
          </button>
          <button className="call__ctrl" aria-pressed={speaker} onClick={() => setSpeaker((s) => !s)}>
            <span><Volume2 /></span>
            <span>{t('call.speaker')}</span>
          </button>
          <button className="call__ctrl call__ctrl--end" onClick={() => navigate(-1)}>
            <span><PhoneOff /></span>
            <span>{t('call.end')}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
