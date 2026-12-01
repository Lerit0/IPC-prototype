import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Info, MapPin, Mic, MicOff, PhoneOff, Volume2 } from 'lucide-react'
import { useSettings } from '../../context/SettingsContext.jsx'

const services = {
  112: { number: '112', urgent: true, infoKey: 'call.locationShared', Icon: MapPin },
  sns24: { number: '808 24 24 24', urgent: false, infoKey: 'call.sns24Info', Icon: Info },
}

function formatDuration(seconds) {
  const m = String(Math.floor(seconds / 60)).padStart(2, '0')
  const s = String(seconds % 60).padStart(2, '0')
  return `${m}:${s}`
}

// Never dials for real: test participants may be using their own phone.
export default function SimulatedCall() {
  const { service } = useParams()
  const navigate = useNavigate()
  const { t } = useSettings()
  const { number, urgent, infoKey, Icon } = services[service] ?? services.sns24
  const [elapsed, setElapsed] = useState(-3)
  const [muted, setMuted] = useState(false)
  const [speaker, setSpeaker] = useState(false)

  useEffect(() => {
    const id = setInterval(() => setElapsed((e) => e + 1), 1000)
    return () => clearInterval(id)
  }, [])

  const connected = elapsed >= 0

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
