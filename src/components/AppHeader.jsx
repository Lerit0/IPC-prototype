import { useNavigate } from 'react-router-dom'
import { ALargeSmall, ChevronLeft, Square, Volume2 } from 'lucide-react'
import { useSettings } from '../context/SettingsContext.jsx'
import Logo from './Logo.jsx'

// Every screen shares this header: back, title, read aloud and text size (as in the lo-fi).
export default function AppHeader({ title, back, brand = false, showLang = false }) {
  const navigate = useNavigate()
  const { t, lang, toggleLang, cycleTextSize, textSize, speak, stopSpeaking, speaking } = useSettings()

  function handleBack() {
    if (typeof back === 'string') navigate(back)
    else navigate(-1)
  }

  function handleRead() {
    if (speaking) return stopSpeaking()
    const root = document.querySelector('[data-read-root]')
    speak(root ? root.innerText : title)
  }

  return (
    <header className="header">
      {back && (
        <button className="header__back" onClick={handleBack} aria-label={t('header.back')}>
          <ChevronLeft size={28} />
        </button>
      )}
      {brand ? (
        <div className="header__title header__brand">
          <Logo />
          <span>{title}</span>
        </div>
      ) : (
        <h1 className="header__title">{title}</h1>
      )}
      <div className="header__actions">
        {showLang && (
          <button className="icon-btn" onClick={toggleLang} aria-label={t('header.language')}>
            <span className="icon-btn__label">{lang === 'pt' ? 'EN' : 'PT'}</span>
          </button>
        )}
        <button
          className="icon-btn"
          onClick={handleRead}
          aria-pressed={speaking}
          aria-label={speaking ? t('header.stopReading') : t('header.readAloud')}
        >
          {speaking ? <Square size={20} /> : <Volume2 size={24} />}
        </button>
        <button
          className="icon-btn"
          onClick={cycleTextSize}
          aria-pressed={textSize > 0}
          aria-label={`${t('header.textSize')}: ${textSize + 1}/3`}
        >
          <ALargeSmall size={26} />
        </button>
      </div>
    </header>
  )
}
