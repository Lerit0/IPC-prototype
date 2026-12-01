import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AudioLines, BriefcaseMedical, Phone, Search, Sparkles, Square, Volume2 } from 'lucide-react'
import Logo from '../../components/Logo.jsx'
import PriorityBadge from '../../components/PriorityBadge.jsx'
import { Segmented, languageOptions, sizeOptions } from '../profile/Profile.jsx'
import { useSettings } from '../../context/SettingsContext.jsx'

// Short first-run tutorial for people who never used a triage service (29% in our survey).
// Every slide can be skipped, and it can be replayed from Perfil.
function Welcome() {
  const { t, lang, setLang, textSize, setTextSize } = useSettings()
  return (
    <>
      <div className="onboarding__art onboarding__art--brand"><Logo size={56} /></div>
      <h1 className="title-xl">{t('onboarding.welcomeTitle')}</h1>
      <p className="muted">{t('onboarding.welcomeText')}</p>
      <div className="stack" style={{ gap: 'var(--sp-2)' }}>
        <span className="settings__label">{t('profile.language')}</span>
        <Segmented label={t('profile.language')} options={languageOptions} value={lang} onChange={setLang} />
      </div>
      <div className="stack" style={{ gap: 'var(--sp-2)' }}>
        <span className="settings__label">{t('profile.textSize')}</span>
        <Segmented label={t('profile.textSize')} options={sizeOptions} value={textSize} onChange={setTextSize} />
      </div>
    </>
  )
}

function TriageSlide() {
  const { t } = useSettings()
  return (
    <>
      <div className="onboarding__art"><BriefcaseMedical size={48} aria-hidden="true" /></div>
      <h1 className="title-xl">{t('onboarding.triageTitle')}</h1>
      <p className="muted">{t('onboarding.triageText')}</p>
      <p className="row small" style={{ gap: 'var(--sp-2)' }}>
        <AudioLines size={18} color="var(--c-primary)" aria-hidden="true" /> {t('onboarding.triageVoice')}
      </p>
      <div className="card onboarding__outcomes">
        <span className="eyebrow">{t('onboarding.outcomesEyebrow')}</span>
        {['emergency', 'ed', 'professional', 'selfcare'].map((o) => (
          <div className="row" key={o}>
            <PriorityBadge outcome={o} />
            <span className="small">{t(`onboarding.outcome.${o}`)}</span>
          </div>
        ))}
      </div>
    </>
  )
}

function SymptomsSlide() {
  const { t } = useSettings()
  return (
    <>
      <div className="onboarding__art"><Search size={48} aria-hidden="true" /></div>
      <h1 className="title-xl">{t('onboarding.symptomsTitle')}</h1>
      <p className="muted">{t('onboarding.symptomsText')}</p>
      <div className="card">
        <span className="eyebrow">{t('onboarding.example')}</span>
        <p>“{t('symptoms.voiceSample')}”</p>
        <p className="small muted">→ {t('onboarding.symptomsExample')}</p>
      </div>
    </>
  )
}

function SafetySlide() {
  const { t } = useSettings()
  return (
    <>
      <div className="onboarding__art onboarding__art--urgent"><Phone size={48} aria-hidden="true" /></div>
      <h1 className="title-xl">{t('onboarding.safetyTitle')}</h1>
      <p className="muted">{t('onboarding.safetyText')}</p>
      <p className="row small" style={{ gap: 'var(--sp-2)', alignItems: 'flex-start' }}>
        <Sparkles size={18} color="var(--c-ai)" style={{ flex: 'none' }} aria-hidden="true" /> {t('onboarding.aiText')}
      </p>
    </>
  )
}

const slides = [Welcome, TriageSlide, SymptomsSlide, SafetySlide]

export default function Onboarding() {
  const { t, setOnboarded, speak, stopSpeaking, speaking } = useSettings()
  const navigate = useNavigate()
  const [index, setIndex] = useState(0)
  const Slide = slides[index]
  const last = index === slides.length - 1

  function finish() {
    stopSpeaking()
    setOnboarded(true)
    navigate('/', { replace: true })
  }

  return (
    <div className="screen onboarding">
      <div className="onboarding__top">
        <span className="small muted grow">{t('onboarding.step', { n: index + 1, total: slides.length })}</span>
        <button
          className="icon-btn"
          aria-pressed={speaking}
          aria-label={speaking ? t('header.stopReading') : t('header.readAloud')}
          onClick={() => (speaking ? stopSpeaking() : speak(document.querySelector('[data-read-root]')?.innerText))}
        >
          {speaking ? <Square size={20} /> : <Volume2 size={24} />}
        </button>
        {!last && <button className="btn btn--ghost" onClick={finish}>{t('onboarding.skip')}</button>}
      </div>
      <main className="screen__body onboarding__body" data-read-root aria-live="polite" key={index}>
        <Slide />
      </main>
      <div className="screen__footer stack" style={{ gap: 'var(--sp-3)' }}>
        <div className="dots" aria-hidden="true">
          {slides.map((_, i) => <span key={i} className={i === index ? 'on' : ''} />)}
        </div>
        <div className="row">
          {index > 0 && (
            <button className="btn btn--secondary" onClick={() => setIndex(index - 1)}>{t('onboarding.back')}</button>
          )}
          <button className="btn btn--primary grow" onClick={() => (last ? finish() : setIndex(index + 1))}>
            {last ? t('onboarding.start') : t('onboarding.next')}
          </button>
        </div>
      </div>
    </div>
  )
}
