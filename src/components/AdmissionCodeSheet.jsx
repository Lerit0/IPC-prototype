import { SunMedium, Volume2 } from 'lucide-react'
import Sheet from './Sheet.jsx'
import { useSettings } from '../context/SettingsContext.jsx'

export default function AdmissionCodeSheet({ code, hospital, onClose }) {
  const { t, speak } = useSettings()
  const spoken = code.split('').join(' ')

  return (
    <Sheet title={t('ed.codeTitle')} onClose={onClose}>
      <p className="muted">{t('ed.codeText', { hospital })}</p>
      <div className="admission">
        <strong className="admission__code" aria-label={spoken}>{code}</strong>
        <span className="small muted">{t('ed.codeValid')}</span>
      </div>
      <p className="disclaimer"><SunMedium size={16} aria-hidden="true" /> {t('ed.codeBrightness')}</p>
      <button className="btn btn--secondary btn--block" onClick={() => speak(`${t('ed.codeTitle')}: ${spoken}`)}>
        <Volume2 size={18} aria-hidden="true" /> {t('ed.codeRead')}
      </button>
    </Sheet>
  )
}
