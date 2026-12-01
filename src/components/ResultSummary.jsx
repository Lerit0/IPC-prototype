import { useSettings } from '../context/SettingsContext.jsx'
import AIBadge from './AIBadge.jsx'
import PriorityBadge from './PriorityBadge.jsx'

function confidenceLabel(c, t) {
  if (c >= 0.8) return t('triage.confidenceHigh')
  if (c >= 0.65) return t('triage.confidenceMedium')
  return t('triage.confidenceLow')
}

// Short summary of the triage result, with AI label and confidence (report requirement).
export default function ResultSummary({ result }) {
  const { t, lang } = useSettings()
  const pct = Math.round(result.confidence * 100)

  return (
    <div className="stack" style={{ gap: 'var(--sp-2)' }}>
      <span className="eyebrow">{t('triage.resultEyebrow')}</span>
      <h2 className="title-l">{result.condition[lang]}</h2>
      <div className="chip-row" style={{ gap: 6 }}>
        <PriorityBadge outcome={result.outcome} />
        <span className="badge badge--outline">{result.specialty[lang]}</span>
      </div>
      <div className="confidence">
        <AIBadge labelKey="triage.aiAnalysis" />
        <span className="small">
          <strong>{t('triage.confidence')}:</strong> {confidenceLabel(result.confidence, t)} ({pct}%)
        </span>
        <span className="confidence__bar"><span style={{ width: `${pct}%` }} /></span>
        <p className="small muted">{t('triage.confidenceHelp')}</p>
      </div>
    </div>
  )
}
