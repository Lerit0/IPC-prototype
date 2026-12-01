import { CircleCheck } from 'lucide-react'
import { useSettings } from '../context/SettingsContext.jsx'

// The number of AI questions isn't known in advance, so progress is shown per phase
// rather than as "question 3 of 12".
export default function ProgressPhases({ phase, value }) {
  const { t } = useSettings()
  const fills = { first: [value, 0], essential: [value, 0], adaptive: [1, value] }[phase]
  const label = { first: t('triage.phaseFirst'), essential: t('triage.phaseEssential'), adaptive: t('triage.phaseAdaptive') }[phase]

  return (
    <div className="phases">
      {phase === 'adaptive' && (
        <span className="phases__done">
          <CircleCheck size={16} aria-hidden="true" /> {t('triage.essentialDone')}
        </span>
      )}
      <span className="phases__label">{label}</span>
      <div
        className="phases__bars"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(((fills[0] + fills[1]) / 2) * 100)}
      >
        {fills.map((fill, i) => (
          <span key={i} className="phases__bar">
            <span style={{ width: `${Math.round(fill * 100)}%` }} />
          </span>
        ))}
      </div>
    </div>
  )
}
