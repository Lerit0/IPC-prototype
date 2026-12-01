import { Clock, X } from 'lucide-react'
import { symptoms } from '../data/symptoms.js'
import { useSettings } from '../context/SettingsContext.jsx'

export function formatDuration(duration, t) {
  if (!duration) return null
  if (duration.days === 0) return t('symptoms.today')
  if (duration.days === 1) return t('symptoms.oneDay')
  return t('symptoms.nDays', { n: duration.days })
}

// "What we understood" chip: shows the parsed symptom and lets the user remove a misread one.
export default function SymptomChip({ id, duration, onRemove, urgent = false }) {
  const { t, lang } = useSettings()
  const label = symptoms[id]?.[lang] ?? id
  const time = formatDuration(duration, t)

  return (
    <span className={`chip ${urgent ? 'chip--urgent' : ''}`}>
      <span>{label}</span>
      {time && (
        <span className="chip__time">
          <Clock size={12} aria-hidden="true" /> {time}
        </span>
      )}
      {onRemove && (
        <button className="chip__remove" onClick={onRemove} aria-label={t('symptoms.remove', { name: label })}>
          <X size={16} />
        </button>
      )}
    </span>
  )
}
