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

// Setting only `utterance.lang` lets the browser fall back to its default voice (often an
// English or Brazilian one reading Portuguese text). Pick a real voice for the language
// instead: an exact match (pt-PT / en-GB) first, preferring natural-sounding voices and
// avoiding novelty ones, then any voice of the same language.
const speechLang = { pt: 'pt-PT', en: 'en-GB' }
const preferredVoices = /joana|catarina|raquel|duarte|natural|neural|premium|enhanced|google|microsoft/i
const noveltyVoices = /eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|bad news|bells|boing|bubbles|cellos|jester|organ|superstar|trinoids|whisper|wobble|zarvox|albert|fred|junior|kathy|ralph/i

function pickVoice(voices, lang) {
  const target = speechLang[lang].toLowerCase()
  const base = target.slice(0, 2)
  const score = (v) => {
    const code = v.lang.toLowerCase().replace('_', '-')
    if (!code.startsWith(base)) return -1
    let n = code === target ? 100 : 10
    if (lang === 'pt' && code === 'pt-br') n = 5
    if (preferredVoices.test(v.name)) n += 20
    if (noveltyVoices.test(v.name)) n -= 30
    if (v.localService) n += 2
    return n
  }
  let best = null
  let bestScore = -1
  for (const v of voices) {
    const n = score(v)
    if (n > bestScore) {
      best = v
      bestScore = n
    }
  }
  return best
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
  const [voices, setVoices] = useState([])

  // The voice list loads asynchronously in most browsers.
  useEffect(() => {
    if (!('speechSynthesis' in window)) return
    const load = () => setVoices(window.speechSynthesis.getVoices())
    load()
    window.speechSynthesis.addEventListener('voiceschanged', load)
    return () => window.speechSynthesis.removeEventListener('voiceschanged', load)
  }, [])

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
      const voice = pickVoice(voices.length ? voices : window.speechSynthesis.getVoices(), lang)
      if (voice) utterance.voice = voice
      utterance.lang = voice?.lang ?? speechLang[lang]
      utterance.rate = 0.95
      utterance.onend = () => setSpeaking(false)
      utterance.onerror = () => setSpeaking(false)
      setSpeaking(true)
      window.speechSynthesis.speak(utterance)
    },
    [lang, voices],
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
