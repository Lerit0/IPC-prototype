import { useSettings } from '../context/SettingsContext.jsx'

// Priority uses the Manchester triage colours that Portuguese emergency departments
// already put on patients' wristbands, so the meaning is familiar.
export const priorities = {
  emergency: 'red',
  ed: 'orange',
  professional: 'yellow',
  selfcare: 'green',
}

export default function PriorityBadge({ outcome }) {
  const { t } = useSettings()
  const level = priorities[outcome]
  return (
    <span className={`badge priority priority--${level}`}>
      <span className="priority__dot" aria-hidden="true" />
      {t(`priority.${level}`)}
    </span>
  )
}
