import { ClipboardList } from 'lucide-react'
import VoiceInputButton from './VoiceInputButton.jsx'
import { itemLabel } from '../data/history.js'
import { useSettings } from '../context/SettingsContext.jsx'
import { useSession } from '../context/SessionContext.jsx'

function painLevel(n) {
  if (n === 0) return 0
  if (n <= 3) return 1
  if (n <= 6) return 2
  if (n <= 8) return 3
  return 4
}

// The clinical data card, shown in the questionnaire and in the voice assistant.
export function ClinicalSummary() {
  const { t, lang } = useSettings()
  const { clinical } = useSession()
  const list = (section) =>
    clinical[section].length ? clinical[section].map((item) => itemLabel(item, lang)).join(', ') : t('profile.none')

  return (
    <div className="card history-card">
      <span className="eyebrow row" style={{ gap: 6 }}><ClipboardList size={16} aria-hidden="true" /> {t('triage.fromHistory')}</span>
      <dl>
        <dt>{t('triage.conditions')}</dt><dd>{list('conditions')}</dd>
        <dt>{t('triage.medication')}</dt><dd>{list('medication')}</dd>
        <dt>{t('triage.allergies')}</dt><dd>{list('allergies')}</dd>
      </dl>
    </div>
  )
}

export default function AnswerInput({ question, value, onChange, extra, onExtraChange }) {
  const { t, lang } = useSettings()

  if (question.type === 'scale') {
    const painWords = t('triage.painWords')
    return (
      <div className="stack">
        <div className="scale" role="radiogroup" aria-label={question.title[lang]}>
          {Array.from({ length: 11 }, (_, n) => (
            <button
              key={n}
              role="radio"
              aria-checked={value === n}
              className={`scale__item scale__item--l${painLevel(n)}`}
              onClick={() => onChange(n)}
            >
              {n}
            </button>
          ))}
        </div>
        <div className="row row--between small muted">
          <span>{painWords[0]}</span>
          <span>{t('triage.worstPain')}</span>
        </div>
        <p className="scale__readout" aria-live="polite">
          {value !== undefined && `${value} · ${painWords[painLevel(value)]}`}
        </p>
      </div>
    )
  }

  if (question.type === 'open') {
    return (
      <div className="textbox">
        <textarea
          rows={4}
          aria-label={question.title[lang]}
          value={value ?? ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder={question.placeholder[lang]}
        />
        <VoiceInputButton onResult={onChange} fallbackText={question.placeholder[lang].replace(/^(Ex\.|E\.g\.)\s*/, '')} />
      </div>
    )
  }

  const options = (
    <div className={`options ${question.options.length === 3 ? 'options--row' : ''}`} role="radiogroup" aria-label={question.title[lang]}>
      {question.options.map((o) => (
        <button key={o.value} role="radio" aria-checked={value === o.value} className="option" onClick={() => onChange(o.value)}>
          {o[lang]}
        </button>
      ))}
    </div>
  )

  if (question.type === 'confirm') {
    return (
      <div className="stack">
        <ClinicalSummary />
        {options}
        {value === 'changed' && (
          <div className="textbox">
            <textarea
              rows={3}
              aria-label={t('triage.whatChanged')}
              placeholder={t('triage.whatChanged')}
              value={extra ?? ''}
              onChange={(e) => onExtraChange(e.target.value)}
            />
          </div>
        )}
      </div>
    )
  }

  return options
}
