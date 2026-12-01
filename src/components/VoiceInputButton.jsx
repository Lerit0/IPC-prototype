import { useEffect, useRef, useState } from 'react'
import { Mic, Square } from 'lucide-react'
import { useSettings } from '../context/SettingsContext.jsx'

// Uses the browser's speech recognition when available. Otherwise (or if the mic is
// blocked) it simulates listening and returns `fallbackText`, so the flow stays testable.
// `variant="large"` is the round push-to-talk button of the voice assistant.
export default function VoiceInputButton({ onResult, fallbackText, onStart, variant, label }) {
  const { t, lang } = useSettings()
  const [listening, setListening] = useState(false)
  const recognitionRef = useRef(null)
  const timerRef = useRef(null)

  useEffect(() => () => {
    recognitionRef.current?.abort()
    clearTimeout(timerRef.current)
  }, [])

  function simulate() {
    setListening(true)
    timerRef.current = setTimeout(() => {
      setListening(false)
      onResult(fallbackText)
    }, 2200)
  }

  function start() {
    onStart?.()
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!Recognition) return simulate()

    const recognition = new Recognition()
    recognition.lang = lang === 'pt' ? 'pt-PT' : 'en-GB'
    recognition.interimResults = false
    recognition.onresult = (event) => onResult(event.results[0][0].transcript)
    recognition.onerror = () => {
      recognitionRef.current = null
      simulate()
    }
    recognition.onend = () => {
      if (recognitionRef.current) setListening(false)
    }
    recognitionRef.current = recognition
    setListening(true)
    recognition.start()
  }

  function stop() {
    recognitionRef.current?.stop()
    clearTimeout(timerRef.current)
    setListening(false)
  }

  if (variant === 'large') {
    return (
      <button
        type="button"
        className={`mic-btn ${listening ? 'mic-btn--on' : ''}`}
        onClick={listening ? stop : start}
        aria-pressed={listening}
      >
        <span className="mic-btn__circle">{listening ? <Square size={26} aria-hidden="true" /> : <Mic size={30} aria-hidden="true" />}</span>
        <span aria-live="polite">{listening ? t('voice.listening') : label ?? t('assistant.speak')}</span>
      </button>
    )
  }

  return (
    <button
      type="button"
      className={`voice-btn ${listening ? 'voice-btn--on' : ''}`}
      onClick={listening ? stop : start}
      aria-pressed={listening}
    >
      {listening ? <Square size={14} aria-hidden="true" /> : <Mic size={16} aria-hidden="true" />}
      <span aria-live="polite">{listening ? t('voice.listening') : t('voice.speak')}</span>
    </button>
  )
}
