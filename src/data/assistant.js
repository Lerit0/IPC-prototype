// Mock "understanding" for the voice assistant: deterministic rules that turn a spoken or
// typed reply into the same answer values the questionnaire uses, recognise what the person
// wants to do (go back, hear it again, ask for help…) and pick a fitting reply.

export function normalize(text) {
  return text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’`]/g, "'").trim()
}

const has = (n, re) => re.test(n)

const numberWords = {
  zero: 0, nada: 0, none: 0, nenhuma: 0,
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

// "um"/"uma"/"one" only count on their own: "é uma dor forte" is not a 1.
function findNumber(n) {
  const digits = n.match(/\b(\d{1,2})\b/)
  if (digits) return Number(digits[1])
  for (const [word, value] of Object.entries(numberWords)) {
    if (new RegExp(`\\b${word}\\b`).test(n)) return value
  }
  if (/^(um|uma|one|nivel um|level one)$/.test(n)) return 1
  return undefined
}

// Pain in words, for people who don't think in numbers.
function painFromWords(n) {
  if (has(n, /(insuportavel|horrivel|a pior|terrivel|unbearable|worst|excruciating)/)) return 9
  if (has(n, /(muito forte|muita dor|doi muito|doi-me muito|very (bad|strong|painful)|really bad|severe)/)) return 8
  if (has(n, /(forte|bastante|intensa|\bmuito\b|strong|bad|a lot)/)) return 7
  if (has(n, /(moderad|media|mais ou menos|razoavel|moderate|medium|so-so)/)) return 5
  if (has(n, /(ligeir|pouca|fraca|pouco|leve|mild|a little|slight|not much)/)) return 2
  if (has(n, /(sem dor|nao doi|no pain|doesn'?t hurt)/)) return 0
  return undefined
}

const UNKNOWN = /(nao sei|nao tenho a certeza|nao tenho certeza|talvez|se calhar|mais ou menos|not sure|don'?t know|no idea|maybe|unsure|i'?m not certain)/
const NO = /\b(nao|no|nope|nunca|never|nada|nem por isso|de todo|not really)\b/
const YES = /\b(sim|yes|yeah|yep|tenho|sinto|claro|sure|correct|certo|correto|acho que sim|um pouco|bastante|i do|i have)\b/

// The first word usually decides ("sim, mas não muito" is a yes).
function yesNoUnknown(n) {
  if (has(n, UNKNOWN)) return 'unknown'
  if (has(n, /^(sim|yes|yeah|yep|claro|sure)\b/)) return 'yes'
  if (has(n, /^(nao|no|nope|nunca|never)\b/) || has(n, /acho que nao|i don'?t think so/)) return 'no'
  if (has(n, NO)) return 'no'
  if (has(n, YES)) return 'yes'
  return undefined
}

const matchers = {
  scale(n) {
    const v = findNumber(n)
    if (v !== undefined && v >= 0 && v <= 10) return v
    return painFromWords(n)
  },
  onset(n) {
    if (has(n, /(hoje|today|esta manha|this morning|esta noite|tonight|agora mesmo|just now|ha (umas|poucas|algumas) horas|hours ago|de repente)/)) return 'today'
    if (has(n, /(anteontem|ontem|yesterday|day before)/)) return '1-2'
    if (has(n, /(semanas|weeks|mais de uma semana|more than a week|mes|month|muito tempo|a long time)/)) return '7+'
    const days = n.match(/(\w+)\s+(dias|days)/)
    if (days) {
      const d = days[1] === 'uns' || days[1] === 'alguns' || days[1] === 'few' ? 4 : findNumber(days[1])
      if (d !== undefined) return d <= 2 ? '1-2' : d <= 7 ? '3-7' : '7+'
    }
    if (has(n, /(semana|week|fim de semana|weekend)/)) return '3-7'
    return undefined
  },
  fever(n) {
    if (has(n, /(nao medi|nao sei|didn'?t measure|haven'?t measured|not sure|don'?t know)/)) return 'unknown'
    const temp = n.match(/\b(3[4-9]|4[0-2])(?:[.,](\d))?/)
    if (temp) {
      const value = Number(`${temp[1]}.${temp[2] ?? 0}`)
      if (value < 37.5) return 'no'
      return value > 38.5 ? 'high' : 'low'
    }
    if (has(n, /(muita|alta|high|very|a lot)/)) return 'high'
    if (has(n, NO) || has(n, /sem febre/)) return 'no'
    if (has(n, /(pouca|baixa|ligeira|low|mild|a little|febricula)/) || has(n, YES)) return 'low'
    return undefined
  },
  history(n) {
    if (has(n, /(nada mudou|nao mudou|nothing changed|no change|igual|same|tudo certo|esta certo)/)) return 'yes'
    if (has(n, /(mudou|mudar|alter|nova|novo|comecei|deixei|changed|new|different|started|stopped)/)) return 'changed'
    if (has(n, NO)) return 'changed'
    if (has(n, YES)) return 'yes'
    return undefined
  },
  ear_side(n) {
    if (has(n, UNKNOWN)) return 'unknown'
    if (has(n, /(dois|ambos|both|two)/)) return 'both'
    if (has(n, /(\bum\b|\bso\b|direito|esquerdo|one|right|left|just)/)) return 'one'
    return undefined
  },
  swallow(n) {
    if (has(n, /(nao consigo|can'?t|cannot|unable)/)) return 'no'
    if (has(n, /(dificuldade|custa|dificil|doi|hard|difficult|hurts)/)) return 'hard'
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
  if (has(n, /(corrigir|errado|wrong|correct it|change|mudar|nao e isso)/) || has(n, /^(nao|no)\b/)) return 'no'
  if (has(n, YES) || has(n, /(isso|exato|exatamente|right|ok|perfeito)/)) return 'yes'
  if (has(n, NO)) return 'no'
  return undefined
}

export function matchSummary(text) {
  const n = normalize(text)
  if (has(n, /(rever|\bver\b|review|check|see)/)) return 'review'
  if (has(n, /(enviar|envia|send|submit|pode ser|esta tudo|tudo certo|done|go ahead|\bsim\b|\byes\b|\bok\b)/)) return 'send'
  return undefined
}

// Second step before sending: once submitted, answers can't be changed.
export function matchConfirmSend(text) {
  const n = normalize(text)
  if (has(n, /(ainda nao|espera|espere|wait|not yet|rever|review|corrigir|mudar|cancel|nao|\bno\b)/)) return 'cancel'
  if (has(n, /(sim|enviar|envia|confirmo|pode|yes|send|confirm|go ahead|\bok\b)/)) return 'send'
  return undefined
}

// --- Intents: what the person wants, beyond answering ---------------------------------

const intents = [
  ['back', /(voltar (atras|a pergunta|para tras)|pergunta anterior|resposta anterior|me enganei|enganei-me|enganei|engano|go back|previous (question|answer)|undo|made a mistake|wrong answer)/],
  ['repeat', /(repet|outra vez|nao ouvi|pode dizer de novo|say (it|that) again|repeat|didn'?t (hear|catch)|pardon|^como\??$|^o que\??$|^what\??$)/],
  ['help', /(nao (percebi|entendi|compreendi)|o que (e que )?(quer|queres) dizer|explic|como assim|como respondo|what do you mean|don'?t understand|didn'?t understand|explain|what does (that|it) mean|how do i answer|^ajuda|^help)/],
  ['progress', /(quant[oa]s? .*falta|falta muito|ainda falta|quantas perguntas|demora muito|how (many|much|long)|almost (done|there)|nearly done)/],
  ['human', /((falar|ligar) (com|a|para) (um |uma |o |a )?(humano|pessoa|enfermeir|medic|alguem|operador)|pessoa real|real person|(talk|speak) to (a |someone|a human|a nurse|a doctor|a person)|human)/],
  ['worried', /(e grave|sera grave|isto e grave|vou morrer|estou (com medo|assustad|preocupad|nervos)|tenho medo|is (it|this) serious|am i (going to die|dying)|i'?m (scared|worried|afraid|frightened))/],
  ['change', /\b(mudar|alterar|corrigir|trocar|change|fix|correct)\b/],
]

export function detectIntent(text) {
  const n = normalize(text)
  return intents.find(([, re]) => re.test(n))?.[0] ?? null
}

export const isThanks = (text) => /(obrigad|thank|agradec)/.test(normalize(text))
export const isGreeting = (text) => /^(ola|oi|bom dia|boa tarde|boa noite|hello|hi|hey)\b/.test(normalize(text))

// Words that point at a question, so "quero mudar a febre" reopens the fever question.
const topics = {
  breathing: /(respir|breath|\bar\b)/,
  pain: /(\bdor\b|\bdoi\b|pain|escala|0 a 10|nota|hurt)/,
  onset: /(quando|comec|inicio|start|onset|began)/,
  fever: /(febre|fever|temperatura|temperature)/,
  history: /(dados|medica|historico|doencas|health info|medication|record)/,
  ear_side: /(\blado\b|side|um ouvido|os dois)/,
  ear_discharge: /(liquido|\bpus\b|sangue|discharge|fluid)/,
  ear_hearing: /(ouco|ouvir|ouve|audic|hear)/,
  swallow: /(engol|swallow)/,
  white_spots: /(manchas|spots)/,
  sudden: /(repente|sudden)/,
  neck: /(pescoco|neck)/,
  location: /(onde|local|where)/,
  worse_effort: /(esforco|baixa|tosse|exert|bend)/,
  worsening: /(piorar|pior|worse)/,
  notes: /(episodio|acrescentar|antes|before|add)/,
}

export function findTopic(text, questions) {
  const n = normalize(text)
  return questions.findIndex((q) => topics[q.id]?.test(n))
}

// Other questions the same sentence already answers ("8, e tenho febre alta desde ontem").
const fillCues = {
  fever: /(\b3[4-9]\b|\b3[4-9][.,]\d|\b4[0-2]\b|febre alta|high fever|sem febre|nao tenho febre|no fever)/,
  onset: /(desde|ha \d|ha (um|uma|dois|duas|tres) |dias|ontem|semana|since|days|yesterday|week)/,
}

export function fillOthers(text, questions, answers, currentId) {
  const n = normalize(text)
  const filled = []
  for (const q of questions) {
    if (q.id === currentId || answers[q.id] !== undefined || !fillCues[q.id]?.test(n)) continue
    const v = matchers[q.id](n)
    if (v !== undefined) filled.push({ question: q, value: v })
  }
  return filled
}

// A short, fitting reaction before the next question, so replies don't feel canned.
const generic = ['assistant.ack.ok', 'assistant.ack.noted', 'assistant.ack.thanks', 'assistant.ack.got']

export function acknowledge(question, value, turn) {
  if (value === 'unknown') return { key: 'assistant.ack.unknown' }
  if (question.id === 'breathing' && value === 'no') return { key: 'assistant.ack.breathingNo' }
  if (question.type === 'scale') {
    if (value >= 7) return { key: 'assistant.ack.painHigh', vars: { n: value } }
    if (value >= 4) return { key: 'assistant.ack.painMid', vars: { n: value } }
    return { key: 'assistant.ack.painLow', vars: { n: value } }
  }
  if (question.id === 'fever' && value === 'high') return { key: 'assistant.ack.feverHigh' }
  if (question.id === 'fever' && value === 'no') return { key: 'assistant.ack.feverNo' }
  if (question.id === 'history' && value === 'yes') return { key: 'assistant.ack.historyYes' }
  const important =
    (question.id === 'ear_discharge' && value === 'yes') ||
    (question.id === 'swallow' && value !== 'yes') ||
    (question.id === 'sudden' && value === 'yes') ||
    (question.id === 'neck' && value === 'yes') ||
    (question.id === 'worsening' && value === 'yes')
  if (important) return { key: 'assistant.ack.important' }
  if (question.type === 'open') return value ? { key: 'assistant.ack.thanks' } : null
  return { key: generic[turn % generic.length] }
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
