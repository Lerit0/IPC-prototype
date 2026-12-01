import Collapsible from './Collapsible.jsx'
import ResultSummary from './ResultSummary.jsx'
import { useSettings } from '../context/SettingsContext.jsx'
import { useSession } from '../context/SessionContext.jsx'

// Collapsed triage summary shown on the referral screens, so it never competes with the main action.
export default function TriageReport() {
  const { t } = useSettings()
  const { triage } = useSession()
  if (!triage.result) return null

  return (
    <section className="card">
      <ResultSummary result={triage.result} />
      <Collapsible summary={t('ed.seeReport')}>
        <p className="small"><strong>{t('triage.yourDescription')}:</strong> {triage.description}</p>
        {triage.vitals && (
          <p className="small">
            <strong>{t('triage.vitalsTitle')}:</strong> {triage.vitals.bpm} {t('triage.bpm')} · {triage.vitals.spo2}%
          </p>
        )}
        <p className="small muted">{t('ed.reportShared')}</p>
      </Collapsible>
    </section>
  )
}
