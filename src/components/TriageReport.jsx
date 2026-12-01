import { HeartPulse } from 'lucide-react'
import Collapsible from './Collapsible.jsx'
import ResultSummary from './ResultSummary.jsx'
import SymptomChip from './SymptomChip.jsx'
import { useSettings } from '../context/SettingsContext.jsx'
import { useSession } from '../context/SessionContext.jsx'
import { buildQuestions } from '../data/questions.js'
import { parseSymptoms } from '../data/symptoms.js'
import { formatAnswer } from '../data/format.js'
import { itemLabel } from '../data/history.js'

function formatTime(iso, lang) {
  if (!iso) return ''
  return new Date(iso).toLocaleString(lang === 'pt' ? 'pt-PT' : 'en-GB', {
    day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit',
  })
}

// The triage summary shown on every result screen. It stays collapsed so it never competes
// with the main action; opened, it is the same report the hospital / professional received.
export default function TriageReport() {
  const { t, lang } = useSettings()
  const { triage, clinical } = useSession()
  if (!triage.result) return null

  const found = parseSymptoms(triage.description)
  const answered = buildQuestions(triage.description).filter((q) => triage.answers[q.id] !== undefined && triage.answers[q.id] !== '')
  const clinicalList = (section) =>
    clinical[section].length ? clinical[section].map((item) => itemLabel(item, lang)).join(', ') : t('profile.none')
  const reportNo = (triage.savedId ?? '').toUpperCase().slice(-6)

  return (
    <section className="card">
      <ResultSummary result={triage.result} />
      <Collapsible summary={t('ed.seeReport')}>
        <article className="report" aria-label={t('report.title')}>
          <header className="report__head">
            <div>
              <span className="eyebrow">{t('report.title')}</span>
              {reportNo && <strong>{t('report.number', { n: reportNo })}</strong>}
            </div>
            <span className="small muted">{formatTime(triage.submittedAt, lang)}</span>
          </header>

          <section className="report__section">
            <h3 className="report__label">{t('report.complaint')}</h3>
            <p>«{triage.description}»</p>
            {found.length > 0 && (
              <div className="chip-row" style={{ gap: 6 }}>
                {found.map((s) => <SymptomChip key={s.id} {...s} />)}
              </div>
            )}
          </section>

          {triage.vitals && (
            <section className="report__section">
              <h3 className="report__label">{t('triage.vitalsTitle')}</h3>
              <p className="row" style={{ gap: 6 }}>
                <HeartPulse size={16} aria-hidden="true" />
                {triage.vitals.bpm} {t('triage.bpm')} · {triage.vitals.spo2}% {t('triage.spo2')}
              </p>
            </section>
          )}

          {answered.length > 0 && (
            <section className="report__section">
              <h3 className="report__label">{t('report.answers')}</h3>
              <dl className="report__answers">
                {answered.map((q) => (
                  <div key={q.id}>
                    <dt>{q.title[lang]}</dt>
                    <dd>{formatAnswer(q, triage.answers[q.id], lang, t)}</dd>
                  </div>
                ))}
                {triage.answers.history_changes && (
                  <div>
                    <dt>{t('triage.whatChanged')}</dt>
                    <dd>{triage.answers.history_changes}</dd>
                  </div>
                )}
              </dl>
            </section>
          )}

          <section className="report__section">
            <h3 className="report__label">{t('triage.fromHistory')}</h3>
            <dl className="report__answers">
              <div><dt>{t('triage.conditions')}</dt><dd>{clinicalList('conditions')}</dd></div>
              <div><dt>{t('triage.medication')}</dt><dd>{clinicalList('medication')}</dd></div>
              <div><dt>{t('triage.allergies')}</dt><dd>{clinicalList('allergies')}</dd></div>
            </dl>
          </section>

          <section className="report__section">
            <h3 className="report__label">{t('report.method')}</h3>
            <p>{t(`history.method.${triage.method}`)}</p>
          </section>

          <p className="small muted">{t(`report.shared.${triage.result.outcome}`)}</p>
        </article>
      </Collapsible>
    </section>
  )
}
