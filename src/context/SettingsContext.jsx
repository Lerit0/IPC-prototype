import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import pt from '../i18n/pt.js'
import en from '../i18n/en.js'

const dictionaries = { pt, en }
const SettingsContext = createContext(null)

function readStored(key, fallback) {
  try {
    const value = localStorage.getItem(key)
    return value === null ? fallback : JSON.parse(value)
  } catch {
    return fallback
  }
}

function store(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Storage can be unavailable (private mode); the setting still works for this session.
  }
}

function lookup(dict, path) {
  return path.split('.').reduce((node, part) => (node == null ? node : node[part]), dict)
}

export function SettingsProvider({ children }) {
  const [lang, setLang] = useState(() => readStored('tp.lang', 'pt'))
  const [textSize, setTextSize] = useState(() => readStored('tp.textSize', 0))
  const [autoRead, setAutoRead] = useState(() => readStored('tp.autoRead', false))
  // Not persisted on purpose: every reload (= every new test participant) sees the tutorial.
  const [onboarded, setOnboarded] = useState(false)
  const [speaking, setSpeaking] = useState(false)

  useEffect(() => store('tp.autoRead', autoRead), [autoRead])

  useEffect(() => {
    document.documentElement.dataset.textSize = String(textSize)
    store('tp.textSize', textSize)
  }, [textSize])

  useEffect(() => {
    document.documentElement.lang = lang
    store('tp.lang', lang)
  }, [lang])

  const t = useCallback(
    (key, vars) => {
      let text = lookup(dictionaries[lang], key) ?? lookup(pt, key) ?? key
      if (vars && typeof text === 'string') {
        text = text.replace(/\{(\w+)\}/g, (_, name) => vars[name] ?? '')
      }
      return text
    },
    [lang],
  )

  const stopSpeaking = useCallback(() => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel()
    setSpeaking(false)
  }, [])

  const speak = useCallback(
    (text) => {
      if (!('speechSynthesis' in window) || !text) return
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = lang === 'pt' ? 'pt-PT' : 'en-GB'
      utterance.rate = 0.95
      utterance.onend = () => setSpeaking(false)
      utterance.onerror = () => setSpeaking(false)
      setSpeaking(true)
      window.speechSynthesis.speak(utterance)
    },
    [lang],
  )

  const value = useMemo(
    () => ({
      lang,
      setLang,
      toggleLang: () => setLang((l) => (l === 'pt' ? 'en' : 'pt')),
      textSize,
      setTextSize,
      cycleTextSize: () => setTextSize((s) => (s + 1) % 3),
      autoRead,
      setAutoRead,
      onboarded,
      setOnboarded,
      t,
      speak,
      stopSpeaking,
      speaking,
    }),
    [lang, textSize, autoRead, onboarded, t, speak, stopSpeaking, speaking],
  )

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
}

export function useSettings() {
  return useContext(SettingsContext)
}
