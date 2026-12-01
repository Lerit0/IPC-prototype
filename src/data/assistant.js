// Mock "understanding" for the voice assistant: deterministic keyword rules that turn a
// spoken or typed reply into the same answer values the questionnaire uses.

export function normalize(text) {
  return text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’`]/g, "'")
}

const has = (n, re) => re.test(n)

const numberWords = {
  zero: 0, nada: 0, none: 0,
  um: 1, uma: 1, one: 1,
  dois: 2, duas: 2, two: 2,
  tres: 3, three: 3,
  quatro: 4, four: 4,
  cinco: 5, five: 5,
  seis: 6, six: 6,
  sete: 7, seven: 7,
  oito: 8, eight: 8,
  nove: 9, nine: 9,
  dez: 10, ten: 10,
}

function findNumber(n) {
  const digits = n.match(/\b(\d{1,2})\b/)
  if (digits) return Number(digits[1])
  for (const [word, value] of Object.entries(numberWords)) {
    if (new RegExp(`\\b${word}\\b`).test(n)) return value
  }
  return undefined
}

const UNKNOWN = /(nao sei|nao tenho a certeza|talvez|not sure|don'?t know|no idea|maybe|unsure)/
const NO = /\b(nao|no|nope|nunca|never|nada)\b/
const YES = /\b(sim|yes|yeah|yep|tenho|sinto|claro|sure|correct|certo|correto)\b/

function yesNoUnknown(n) {
  if (has(n, UNKNOWN)) return 'unknown'
  if (has(n, NO)) return 'no'
  if (has(n, YES)) return 'yes'
  return undefined
}

const matchers = {
  scale(n) {
    const v = findNumber(n)
    return v !== undefined && v >= 0 && v <= 10 ? v : undefined
  },
  onset(n) {
    if (has(n, /(hoje|today|esta manha|this morning|agora mesmo|just now)/)) return 'today'
    if (has(n, /(anteontem|ontem|yesterday)/)) return '1-2'
    if (has(n, /(semanas|weeks|mais de uma semana|more than a week|mes|month)/)) return '7+'
    const days = n.match(/(\w+)\s+(dias|days)/)
    if (days) {
      const d = findNumber(days[1])
      if (d !== undefined) return d <= 2 ? '1-2' : d <= 7 ? '3-7' : '7+'
    }
    if (has(n, /(semana|week)/)) return '3-7'
    return undefined
  },
  fever(n) {
    if (has(n, /(nao medi|nao sei|didn'?t measure|not sure|don'?t know)/)) return 'unknown'
    const temp = n.match(/\b(3[4-9]|4[0-2])(?:[.,](\d))?/)
    if (temp) {
      const value = Number(`${temp[1]}.${temp[2] ?? 0}`)
      if (value < 37.5) return 'no'
      return value > 38.5 ? 'high' : 'low'
    }
    if (has(n, /(muita|alta|high|very)/)) return 'high'
    if (has(n, NO) || has(n, /sem febre/)) return 'no'
    if (has(n, /(pouca|baixa|ligeira|low|mild|a little)/) || has(n, YES)) return 'low'
    return undefined
  },
  history(n) {
    if (has(n, /(nada mudou|nao mudou|nothing changed|no change|igual|same)/)) return 'yes'
    if (has(n, /(mudou|mudar|alter|nova|novo|changed|new|different)/)) return 'changed'
    if (has(n, NO)) return 'changed'
    if (has(n, YES)) return 'yes'
    return undefined
  },
  ear_side(n) {
    if (has(n, UNKNOWN)) return 'unknown'
    if (has(n, /(dois|ambos|both|two)/)) return 'both'
    if (has(n, /(um|so|direito|esquerdo|one|right|left|just)/)) return 'one'
    return undefined
  },
  swallow(n) {
    if (has(n, /(nao consigo|can'?t|cannot|unable)/)) return 'no'
    if (has(n, /(dificuldade|custa|dificil|hard|difficult|hurts)/)) return 'hard'
    if (has(n, /(sim|consigo|yes|can|bem|fine)/)) return 'yes'
    return undefined
  },
}

// Returns the answer value for `question`, or undefined if the reply wasn't understood.
export function matchAnswer(question, text) {
  const n = normalize(text)
  if (question.type === 'open') return text.trim()
  if (question.type === 'scale') return matchers.scale(n)
  if (matchers[question.id]) {
    const v = matchers[question.id](n)
    if (v !== undefined) return v
  }
  const values = question.options.map((o) => o.value)
  if (values.includes('yes') && values.includes('no')) {
    const v = yesNoUnknown(n)
    if (v !== undefined) return v
  }
  // Last resort: the user read out one of the options.
  return question.options.find((o) => n.includes(normalize(o.pt)) || n.includes(normalize(o.en)))?.value
}

export function matchConfirm(text) {
  const n = normalize(text)
  if (has(n, /(corrigir|errado|wrong|correct it|change|mudar)/) || has(n, NO)) return 'no'
  if (has(n, YES) || has(n, /(isso|exato|right|ok)/)) return 'yes'
  return undefined
}

export function matchSummary(text) {
  const n = normalize(text)
  if (has(n, /(rever|ver|review|check)/)) return 'review'
  if (has(n, /(enviar|envia|send|submit|sim|yes|ok)/)) return 'send'
  return undefined
}

// What the simulated microphone "hears" when the browser has no speech recognition.
// Together with the triage voice sample (ear pain) this leads to the ED referral path.
export const sampleAnswers = {
  breathing: { pt: 'Não, respiro bem', en: 'No, I’m breathing fine' },
  pain: { pt: 'Oito', en: 'Eight' },
  onset: { pt: 'Desde ontem', en: 'Since yesterday' },
  fever: { pt: 'Sim, 38 graus', en: 'Yes, 38 degrees' },
  history: { pt: 'Sim, está tudo igual', en: 'Yes, it’s all the same' },
  history_changes: { pt: 'Comecei a tomar ibuprofeno', en: 'I started taking ibuprofen' },
  ear_side: { pt: 'Só no direito', en: 'Just the right one' },
  ear_discharge: { pt: 'Não', en: 'No' },
  ear_hearing: { pt: 'Sim, ouço menos', en: 'Yes, I hear less' },
  notes: { pt: 'Não, nada de especial', en: 'No, nothing in particular' },
  swallow: { pt: 'Sim, consigo', en: 'Yes, I can' },
  white_spots: { pt: 'Não sei', en: 'I’m not sure' },
  sudden: { pt: 'Não', en: 'No' },
  neck: { pt: 'Não', en: 'No' },
  location: { pt: 'Na testa', en: 'On my forehead' },
  worse_effort: { pt: 'Não', en: 'No' },
  worsening: { pt: 'Sim, está a piorar', en: 'Yes, it’s getting worse' },
}
