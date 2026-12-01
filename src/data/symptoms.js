// Curated symptom database (mock). The "natural language" parser is deterministic keyword
// matching, so every usability-test session behaves the same way.

export const symptoms = {
  sore_throat: { pt: 'Dor de garganta', en: 'Sore throat', keys: ['garganta', 'throat'] },
  fever: { pt: 'Febre', en: 'Fever', keys: ['febre', 'fever', 'temperatura', 'quente'] },
  cough: { pt: 'Tosse', en: 'Cough', keys: ['tosse', 'tossir', 'cough'] },
  runny_nose: { pt: 'Nariz entupido', en: 'Blocked nose', keys: ['nariz', 'ranho', 'espirr', 'congest', 'nose', 'sneez'] },
  headache: { pt: 'Dor de cabeça', en: 'Headache', keys: ['cabeca', 'headache', 'enxaqueca', 'migraine'] },
  ear_pain: { pt: 'Dor de ouvido', en: 'Earache', keys: ['ouvido', 'orelha', /\bears?\b/, 'earache'] },
  swallowing: { pt: 'Dificuldade em engolir', en: 'Difficulty swallowing', keys: ['engolir', 'swallow'] },
  fatigue: { pt: 'Cansaço', en: 'Tiredness', keys: ['cansa', 'fadiga', 'mal-estar', 'mal estar', 'tired', 'fatigue'] },
  body_aches: { pt: 'Dores no corpo', en: 'Body aches', keys: ['dores no corpo', 'musculares', 'body ache', 'aching'] },
  nausea: { pt: 'Náuseas ou vómitos', en: 'Nausea or vomiting', keys: ['enjo', 'nausea', 'vomit'] },
  diarrhea: { pt: 'Diarreia', en: 'Diarrhoea', keys: ['diarreia', 'diarrh'] },
  light_sensitivity: { pt: 'Sensibilidade à luz', en: 'Sensitivity to light', keys: ['luz', /\blight\b/] },
  facial_pain: { pt: 'Dor na cara', en: 'Facial pain', keys: [/\bcara\b/, 'testa', /\bface\b/, 'forehead', 'sinus'] },
  ear_discharge: { pt: 'Corrimento no ouvido', en: 'Ear discharge', keys: ['corrimento', 'pus', 'discharge'] },
  swollen_glands: { pt: 'Gânglios inchados', en: 'Swollen glands', keys: ['ganglio', 'gland'] },

  // Red flags: never show probable causes for these.
  chest_pain: { pt: 'Dor no peito', en: 'Chest pain', keys: ['peito', 'chest'], redFlag: true },
  breathless: {
    pt: 'Falta de ar',
    en: 'Shortness of breath',
    keys: ['falta de ar', 'respirar', 'sufoc', 'breath'],
    redFlag: true,
  },
  fainting: { pt: 'Desmaio', en: 'Fainting', keys: ['desmai', 'faint', 'perdi os sentidos'], redFlag: true },
  stroke_signs: {
    pt: 'Fraqueza num lado do corpo',
    en: 'Weakness on one side',
    keys: ['boca torta', 'dormente', 'fraqueza num lado', 'numb', 'face drooping'],
    redFlag: true,
  },
  bleeding: { pt: 'Hemorragia', en: 'Heavy bleeding', keys: ['hemorragia', 'sangra muito', 'sangrar muito', 'heavy bleeding', 'bleeding heavily'], redFlag: true },
}

export const commonSymptoms = ['fever', 'sore_throat', 'cough', 'headache', 'ear_pain', 'runny_nose']

export const causes = [
  {
    id: 'amigdalite',
    name: { pt: 'Amigdalite', en: 'Tonsillitis' },
    frequency: 'common',
    symptoms: ['sore_throat', 'fever', 'swallowing', 'swollen_glands'],
    short: {
      pt: 'Inflamação das amígdalas, muitas vezes viral.',
      en: 'Inflamed tonsils, often caused by a virus.',
    },
    description: {
      pt: 'Inflamação das amígdalas, na maioria dos casos causada por um vírus.',
      en: 'Inflammation of the tonsils, in most cases caused by a virus.',
    },
    recovery: { pt: 'Costuma melhorar em 7 a 10 dias.', en: 'Usually gets better in 7 to 10 days.' },
    homeCare: {
      pt: ['Beber líquidos com frequência', 'Descansar', 'Gargarejar com água morna e sal', 'Antipirético se tiver febre'],
      en: ['Drink fluids often', 'Rest', 'Gargle with warm salty water', 'Fever reducer if you have a fever'],
    },
    seekHelp: {
      pt: ['Não conseguir engolir água', 'Febre acima de 39 °C por mais de 3 dias', 'Dificuldade em abrir a boca'],
      en: ['You can’t swallow water', 'Fever above 39 °C for more than 3 days', 'Difficulty opening your mouth'],
    },
  },
  {
    id: 'gripe',
    name: { pt: 'Gripe', en: 'Flu' },
    frequency: 'common',
    symptoms: ['fever', 'body_aches', 'fatigue', 'cough', 'headache', 'sore_throat'],
    short: { pt: 'Infeção viral com febre e mal-estar geral.', en: 'Viral infection with fever and general malaise.' },
    description: {
      pt: 'Infeção respiratória causada pelo vírus influenza. Começa de forma súbita, com febre e dores no corpo.',
      en: 'Respiratory infection caused by the influenza virus. Starts suddenly, with fever and body aches.',
    },
    recovery: { pt: 'Costuma melhorar em 5 a 7 dias.', en: 'Usually gets better in 5 to 7 days.' },
    homeCare: {
      pt: ['Repousar em casa', 'Beber muitos líquidos', 'Paracetamol para a febre e as dores', 'Evitar contacto com pessoas de risco'],
      en: ['Rest at home', 'Drink plenty of fluids', 'Paracetamol for fever and aches', 'Avoid contact with at-risk people'],
    },
    seekHelp: {
      pt: ['Falta de ar', 'Febre que não baixa com medicação', 'Tem mais de 65 anos ou doença crónica'],
      en: ['Shortness of breath', 'Fever that doesn’t go down with medication', 'You are over 65 or have a chronic illness'],
    },
  },
  {
    id: 'constipacao',
    name: { pt: 'Constipação', en: 'Common cold' },
    frequency: 'very_common',
    symptoms: ['runny_nose', 'sore_throat', 'cough', 'fatigue'],
    short: { pt: 'Infeção ligeira do nariz e garganta.', en: 'Mild infection of the nose and throat.' },
    description: {
      pt: 'Infeção viral ligeira do nariz e da garganta. É a infeção mais frequente em adultos.',
      en: 'Mild viral infection of the nose and throat. The most frequent infection in adults.',
    },
    recovery: { pt: 'Costuma melhorar em 7 dias.', en: 'Usually gets better in 7 days.' },
    homeCare: {
      pt: ['Descansar', 'Lavagem nasal com soro fisiológico', 'Beber líquidos quentes'],
      en: ['Rest', 'Rinse your nose with saline', 'Drink warm fluids'],
    },
    seekHelp: {
      pt: ['Sintomas durante mais de 10 dias', 'Febre alta', 'Dor forte no ouvido ou na cara'],
      en: ['Symptoms for more than 10 days', 'High fever', 'Strong ear or facial pain'],
    },
  },
  {
    id: 'otite',
    name: { pt: 'Otite aguda', en: 'Acute ear infection' },
    frequency: 'common',
    symptoms: ['ear_pain', 'fever', 'ear_discharge', 'headache'],
    short: { pt: 'Infeção do ouvido médio, com dor intensa.', en: 'Middle-ear infection with intense pain.' },
    description: {
      pt: 'Infeção do ouvido médio, muitas vezes depois de uma constipação. Pode causar dor forte e diminuição da audição.',
      en: 'Middle-ear infection, often after a cold. Can cause strong pain and reduced hearing.',
    },
    recovery: { pt: 'Costuma melhorar em 3 a 5 dias.', en: 'Usually gets better in 3 to 5 days.' },
    homeCare: {
      pt: ['Analgésico para a dor', 'Calor local suave', 'Não introduzir nada no ouvido'],
      en: ['Pain relief medication', 'Gentle warmth on the ear', 'Don’t put anything in your ear'],
    },
    seekHelp: {
      pt: ['Dor muito forte ou que piora', 'Saída de pus ou sangue do ouvido', 'Inchaço atrás da orelha'],
      en: ['Very strong or worsening pain', 'Pus or blood coming from the ear', 'Swelling behind the ear'],
    },
  },
  {
    id: 'cefaleia',
    name: { pt: 'Cefaleia de tensão', en: 'Tension headache' },
    frequency: 'very_common',
    symptoms: ['headache', 'fatigue', 'light_sensitivity'],
    short: { pt: 'Dor de cabeça em aperto, ligada a stress e cansaço.', en: 'Tight, band-like headache linked to stress and tiredness.' },
    description: {
      pt: 'Dor de cabeça em aperto dos dois lados, frequentemente ligada ao stress, má postura ou falta de sono.',
      en: 'Band-like pain on both sides of the head, often linked to stress, posture or lack of sleep.',
    },
    recovery: { pt: 'Costuma passar em algumas horas.', en: 'Usually goes away within a few hours.' },
    homeCare: {
      pt: ['Descansar num sítio calmo', 'Beber água', 'Paracetamol ou ibuprofeno'],
      en: ['Rest somewhere quiet', 'Drink water', 'Paracetamol or ibuprofen'],
    },
    seekHelp: {
      pt: ['A pior dor de cabeça da sua vida', 'Dor com rigidez do pescoço e febre', 'Dificuldade em falar ou ver'],
      en: ['The worst headache of your life', 'Pain with a stiff neck and fever', 'Trouble speaking or seeing'],
    },
  },
  {
    id: 'sinusite',
    name: { pt: 'Sinusite', en: 'Sinusitis' },
    frequency: 'common',
    symptoms: ['facial_pain', 'runny_nose', 'headache', 'fever'],
    short: { pt: 'Inflamação dos seios nasais, com dor na cara.', en: 'Inflamed sinuses with facial pain.' },
    description: {
      pt: 'Inflamação dos seios perinasais, geralmente depois de uma constipação. Causa pressão na cara e nariz entupido.',
      en: 'Inflammation of the sinuses, usually after a cold. Causes facial pressure and a blocked nose.',
    },
    recovery: { pt: 'Costuma melhorar em 2 a 3 semanas.', en: 'Usually gets better in 2 to 3 weeks.' },
    homeCare: {
      pt: ['Lavagem nasal com soro', 'Inalar vapor de água', 'Analgésico se tiver dor'],
      en: ['Saline nasal rinse', 'Breathe in steam', 'Pain relief if needed'],
    },
    seekHelp: {
      pt: ['Inchaço à volta dos olhos', 'Febre alta', 'Visão dupla'],
      en: ['Swelling around the eyes', 'High fever', 'Double vision'],
    },
  },
  {
    id: 'gastroenterite',
    name: { pt: 'Gastroenterite', en: 'Gastroenteritis' },
    frequency: 'common',
    symptoms: ['nausea', 'diarrhea', 'fever', 'fatigue'],
    short: { pt: 'Infeção do estômago e intestino.', en: 'Stomach and gut infection.' },
    description: {
      pt: 'Infeção do estômago e do intestino, geralmente viral, que causa vómitos e diarreia.',
      en: 'Infection of the stomach and gut, usually viral, causing vomiting and diarrhoea.',
    },
    recovery: { pt: 'Costuma melhorar em 2 a 3 dias.', en: 'Usually gets better in 2 to 3 days.' },
    homeCare: {
      pt: ['Beber pequenos goles de água com frequência', 'Soro de reidratação oral', 'Refeições leves'],
      en: ['Take small sips of water often', 'Oral rehydration solution', 'Light meals'],
    },
    seekHelp: {
      pt: ['Não conseguir manter líquidos', 'Sangue nas fezes', 'Sinais de desidratação (pouca urina, tonturas)'],
      en: ['You can’t keep fluids down', 'Blood in your stools', 'Signs of dehydration (little urine, dizziness)'],
    },
  },
]

const frequencyRank = { very_common: 2, common: 1, uncommon: 0 }

function normalize(text) {
  return text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
}

function parseDuration(text) {
  const n = normalize(text)
  const days = n.match(/(\d+)\s*(dias|days)/)
  if (days) return { days: Number(days[1]) }
  if (/(ontem|yesterday)/.test(n)) return { days: 1 }
  if (/(semana|week)/.test(n)) return { days: 7 }
  if (/(hoje|today|esta manha|this morning)/.test(n)) return { days: 0 }
  return null
}

function matchesKey(normalized, key) {
  return key instanceof RegExp ? key.test(normalized) : normalized.includes(normalize(key))
}

// Turns free text into [{ id, duration }].
export function parseSymptoms(text) {
  const n = normalize(text)
  const duration = parseDuration(text)
  return Object.entries(symptoms)
    .filter(([, s]) => s.keys.some((k) => matchesKey(n, k)))
    .map(([id]) => ({ id, duration }))
}

export function hasRedFlag(list) {
  return list.some(({ id }) => symptoms[id]?.redFlag)
}

export function rankCauses(list) {
  const ids = list.map((s) => s.id)
  return causes
    .map((cause) => ({ cause, matches: cause.symptoms.filter((s) => ids.includes(s)).length }))
    .filter((r) => r.matches > 0)
    .sort((a, b) => b.matches - a.matches || frequencyRank[b.cause.frequency] - frequencyRank[a.cause.frequency])
    .slice(0, 3)
}

export function findCause(id) {
  return causes.find((c) => c.id === id)
}
