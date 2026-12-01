import { Link, useNavigate } from 'react-router-dom'
import { BookOpen, ChevronRight, CircleHelp, ClipboardList, Info, Lock, Phone } from 'lucide-react'
import Screen from '../../components/Screen.jsx'
import { useSettings } from '../../context/SettingsContext.jsx'
import { useSession } from '../../context/SessionContext.jsx'

// Segmented control: every option is visible at once (no hidden cycling like the header Aa).
export function Segmented({ label, options, value, onChange }) {
  return (
    <div className="segmented" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button
          key={o.value}
          role="radio"
          aria-checked={value === o.value}
          className="segmented__item"
          onClick={() => onChange(o.value)}
          style={o.style}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

export const languageOptions = [
  { value: 'pt', label: 'Português' },
  { value: 'en', label: 'English' },
]

export const sizeOptions = [
  { value: 0, label: 'Aa', style: { fontSize: '16px' } },
  { value: 1, label: 'Aa', style: { fontSize: '20px' } },
  { value: 2, label: 'Aa', style: { fontSize: '25px' } },
]

export default function Profile() {
  const { t, lang, setLang, textSize, setTextSize, autoRead, setAutoRead, setOnboarded, speak } = useSettings()
  const { clinical } = useSession()
  const navigate = useNavigate()
  const clinicalCount = clinical.conditions.length + clinical.medication.length + clinical.allergies.length

  return (
    <Screen header={{ title: t('profile.title') }}>
      <section className="stack" aria-labelledby="data-title">
        <h2 id="data-title" className="eyebrow">{t('profile.dataEyebrow')}</h2>
        <Link to="/perfil/dados-clinicos" className="card card--link">
          <div className="row">
            <span className="icon-bubble"><ClipboardList size={22} aria-hidden="true" /></span>
            <div className="grow">
              <strong className="title-l" style={{ fontSize: 'var(--fs-m)' }}>{t('profile.clinicalTitle')}</strong>
              <p className="small muted">{t('profile.clinicalCount', { n: clinicalCount })}</p>
            </div>
            <ChevronRight aria-hidden="true" />
          </div>
        </Link>
      </section>

      <section className="stack" aria-labelledby="a11y-title">
        <h2 id="a11y-title" className="eyebrow">{t('profile.a11yEyebrow')}</h2>
        <div className="card settings">
          <div className="settings__item">
            <span className="settings__label" id="lang-label">{t('profile.language')}</span>
            <Segmented label={t('profile.language')} options={languageOptions} value={lang} onChange={setLang} />
          </div>
          <div className="settings__item">
            <span className="settings__label">{t('profile.textSize')}</span>
            <Segmented label={t('profile.textSize')} options={sizeOptions} value={textSize} onChange={setTextSize} />
            <p className="small muted">{t('profile.textSizeHint')}</p>
          </div>
          <label className="settings__item settings__item--switch">
            <span className="grow">
              <span className="settings__label">{t('profile.autoRead')}</span>
              <span className="small muted" style={{ display: 'block' }}>{t('profile.autoReadHint')}</span>
            </span>
            <input
              type="checkbox"
              role="switch"
              className="switch"
              checked={autoRead}
              onChange={(e) => {
                setAutoRead(e.target.checked)
                if (e.target.checked) speak(t('profile.autoReadOn'))
              }}
            />
          </label>
        </div>
      </section>

      <section className="stack" aria-labelledby="help-title">
        <h2 id="help-title" className="eyebrow">{t('profile.helpEyebrow')}</h2>
        <button
          className="card card--link"
          onClick={() => {
            setOnboarded(false)
            navigate('/bem-vindo')
          }}
        >
          <div className="row">
            <span className="icon-bubble"><BookOpen size={22} aria-hidden="true" /></span>
            <div className="grow">
              <strong className="title-l" style={{ fontSize: 'var(--fs-m)' }}>{t('profile.tutorial')}</strong>
              <p className="small muted">{t('profile.tutorialHint')}</p>
            </div>
            <ChevronRight aria-hidden="true" />
          </div>
        </button>
        <Link to="/perfil/perguntas-frequentes" className="card card--link">
          <div className="row">
            <span className="icon-bubble"><CircleHelp size={22} aria-hidden="true" /></span>
            <div className="grow">
              <strong className="title-l" style={{ fontSize: 'var(--fs-m)' }}>{t('profile.faq')}</strong>
              <p className="small muted">{t('profile.faqHint')}</p>
            </div>
            <ChevronRight aria-hidden="true" />
          </div>
        </Link>
        <Link to="/perfil/sobre" className="card card--link">
          <div className="row">
            <span className="icon-bubble"><Info size={22} aria-hidden="true" /></span>
            <div className="grow">
              <strong className="title-l" style={{ fontSize: 'var(--fs-m)' }}>{t('profile.about')}</strong>
              <p className="small muted">{t('profile.aboutHint')}</p>
            </div>
            <ChevronRight aria-hidden="true" />
          </div>
        </Link>
        <div className="emergency-strip">
          <button className="contact-btn contact-btn--urgent" onClick={() => navigate('/chamada/112')}>
            <span className="row" style={{ gap: 6 }}><Phone size={16} aria-hidden="true" /> {t('home.emergency')}</span>
            <strong>112</strong>
          </button>
          <button className="contact-btn" onClick={() => navigate('/chamada/sns24')}>
            <span className="row" style={{ gap: 6 }}><Phone size={16} aria-hidden="true" /> {t('home.sns24')}</span>
            <strong>808 24 24 24</strong>
          </button>
        </div>
        <p className="disclaimer">
          <Lock size={14} aria-hidden="true" /> {t('profile.privacy')}
        </p>
      </section>
    </Screen>
  )
}
