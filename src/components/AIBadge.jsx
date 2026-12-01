import { Sparkles } from 'lucide-react'
import { useSettings } from '../context/SettingsContext.jsx'

// Every AI-generated or AI-reviewed piece of content carries this label (report requirement).
export default function AIBadge({ labelKey = 'triage.aiQuestion' }) {
  const { t } = useSettings()
  return (
    <span className="badge badge--ai ai-badge">
      <Sparkles size={14} aria-hidden="true" /> {t(labelKey)}
    </span>
  )
}
