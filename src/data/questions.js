// Question bank and routing rules for the adaptive triage questionnaire (mock AI).
// Essential questions are always asked; adaptive ones depend on what the user described.
import { hasRedFlag, parseSymptoms, rankCauses } from './symptoms.js'

const yesNoUnknown = [
  { value: 'yes', pt: 'Sim', en: 'Yes' },
  { value: 'no', pt: 'Não', en: 'No' },
  { value: 'unknown', pt: 'Não sei', en: 'Not sure' },
]

const essential = [
  {
    id: 'breathing',
    type: 'choice',
    title: { pt: 'Tem dificuldade em respirar?', en: 'Do you have difficulty breathing?' },
    help: {
      pt: 'Por exemplo: falta de ar em repouso ou ao falar.',
      en: 'For example: short of breath at rest or while talking.',
    },
    options: yesNoUnknown,
    // Answering "yes" skips the rest of the questionnaire.
    emergency: (value) => value === 'yes',
  },
  {
    id: 'pain',
    type: 'scale',
    title: {
      pt: 'De 0 a 10, quanto lhe dói ou incomoda?',
      en: 'From 0 to 10, how much does it hurt or bother you?',
    },
    help: { pt: '0 = nada · 10 = a pior dor que já sentiu', en: '0 = nothing · 10 = the worst pain you’ve felt' },
  },
  {
    id: 'onset',
    type: 'choice',
    title: { pt: 'Quando começaram os sintomas?', en: 'When did the symptoms start?' },
    options: [
      { value: 'today', pt: 'Hoje', en: 'Today' },
      { value: '1-2', pt: 'Há 1 a 2 dias', en: '1 to 2 days ago' },
      { value: '3-7', pt: 'Há 3 a 7 dias', en: '3 to 7 days ago' },
      { value: '7+', pt: 'Há mais de uma semana', en: 'More than a week ago' },
    ],
    prefill: (triage) => {
      const days = parseSymptoms(triage.description).find((s) => s.duration)?.duration?.days
      if (days === undefined) return undefined
      if (days === 0) return 'today'
      if (days <= 2) return '1-2'
      if (days <= 7) return '3-7'
      return '7+'
    },
  },
  {
    id: 'fever',
    type: 'choice',
    title: { pt: 'Tem febre?', en: 'Do you have a fever?' },
    options: [
      { value: 'no', pt: 'Não', en: 'No' },
      { value: 'low', pt: 'Sim, até 38,5 °C', en: 'Yes, up to 38.5 °C' },
      { value: 'high', pt: 'Sim, acima de 38,5 °C', en: 'Yes, above 38.5 °C' },
      { value: 'unknown', pt: 'Não medi', en: 'I didn’t measure it' },
    ],
  },
  {
    id: 'history',
    type: 'confirm',
    title: { pt: 'Os seus dados de saúde estão atualizados?', en: 'Is your health information up to date?' },
    help: {
      pt: 'Do seu histórico. Não precisa de os escrever de novo.',
      en: 'From your history. You don’t need to type them again.',
    },
    options: [
      { value: 'yes', pt: 'Sim, está correto', en: 'Yes, it’s correct' },
      { value: 'changed', pt: 'Algo mudou', en: 'Something changed' },
    ],
  },
]

const adaptiveSets = {
  ear: [
    {
      id: 'ear_side',
      type: 'choice',
      title: { pt: 'Dói-lhe num ouvido ou nos dois?', en: 'Does one ear hurt, or both?' },
      options: [
        { value: 'one', pt: 'Num ouvido', en: 'One ear' },
        { value: 'both', pt: 'Nos dois', en: 'Both ears' },
        { value: 'unknown', pt: 'Não sei', en: 'Not sure' },
      ],
    },
    {
      id: 'ear_discharge',
      type: 'choice',
      title: { pt: 'Sai líquido, pus ou sangue do ouvido?', en: 'Is fluid, pus or blood coming out of the ear?' },
      options: yesNoUnknown,
    },
    {
      id: 'ear_hearing',
      type: 'choice',
      title: { pt: 'Nota que ouve menos desse lado?', en: 'Do you hear less on that side?' },
      options: yesNoUnknown,
    },
    {
      id: 'notes',
      type: 'open',
      optional: true,
      title: { pt: 'Já teve episódios parecidos?', en: 'Have you had similar episodes before?' },
      placeholder: { pt: 'Ex.: tenho otites frequentes desde…', en: 'E.g. I often get ear infections since…' },
    },
  ],
  throat: [
    {
      id: 'swallow',
      type: 'choice',
      title: { pt: 'Consegue engolir líquidos?', en: 'Can you swallow liquids?' },
      options: [
        { value: 'yes', pt: 'Sim', en: 'Yes' },
        { value: 'hard', pt: 'Com dificuldade', en: 'With difficulty' },
        { value: 'no', pt: 'Não consigo', en: 'I can’t' },
      ],
    },
    {
      id: 'white_spots',
      type: 'choice',
      title: { pt: 'Vê manchas brancas na garganta?', en: 'Do you see white spots in your throat?' },
      options: yesNoUnknown,
    },
    {
      id: 'notes',
      type: 'open',
      optional: true,
      title: { pt: 'Quer acrescentar mais alguma coisa?', en: 'Anything else you’d like to add?' },
      placeholder: { pt: 'Ex.: o meu filho também está doente', en: 'E.g. my child is also ill' },
    },
  ],
  head: [
    {
      id: 'sudden',
      type: 'choice',
      title: {
        pt: 'A dor começou de repente e muito forte?',
        en: 'Did the pain start suddenly and very strongly?',
      },
      options: yesNoUnknown,
    },
    {
      id: 'neck',
      type: 'choice',
      title: { pt: 'Tem o pescoço rígido?', en: 'Is your neck stiff?' },
      help: { pt: 'Dificuldade em encostar o queixo ao peito.', en: 'Hard to touch your chest with your chin.' },
      options: yesNoUnknown,
    },
    {
      id: 'location',
      type: 'open',
      optional: true,
      title: { pt: 'Onde sente a dor?', en: 'Where do you feel the pain?' },
      placeholder: { pt: 'Ex.: atrás dos olhos, só de um lado…', en: 'E.g. behind the eyes, only on one side…' },
    },
  ],
  general: [
    {
      id: 'worse_effort',
      type: 'choice',
      title: {
        pt: 'A dor piora quando se baixa, tosse ou faz esforço?',
        en: 'Does the pain get worse when you bend down, cough or exert yourself?',
      },
      options: yesNoUnknown,
    },
    {
      id: 'worsening',
      type: 'choice',
      title: { pt: 'Os sintomas estão a piorar?', en: 'Are your symptoms getting worse?' },
      options: yesNoUnknown,
    },
    {
      id: 'location',
      type: 'open',
      optional: true,
      title: { pt: 'Onde sente a dor?', en: 'Where do you feel the pain?' },
      placeholder: { pt: 'Ex.: atrás dos olhos, só de um lado…', en: 'E.g. behind the eyes, only on one side…' },
    },
  ],
}

const profiles = {
  ear: {
    condition: { pt: 'Suspeita de otite aguda', en: 'Suspected acute ear infection' },
    specialty: { pt: 'Otorrinolaringologia', en: 'ENT' },
  },
  throat: {
    condition: { pt: 'Suspeita de amigdalite', en: 'Suspected tonsillitis' },
    specialty: { pt: 'Otorrinolaringologia', en: 'ENT' },
  },
  head: {
    condition: { pt: 'Cefaleia a esclarecer', en: 'Headache to be assessed' },
    specialty: { pt: 'Neurologia', en: 'Neurology' },
  },
  general: {
    condition: { pt: 'Quadro a esclarecer', en: 'Condition to be assessed' },
    specialty: { pt: 'Medicina Geral e Familiar', en: 'General practice' },
  },
  emergency: {
    condition: { pt: 'Possível emergência', en: 'Possible emergency' },
    specialty: { pt: 'Emergência médica', en: 'Emergency medicine' },
  },
}

export function symptomGroup(description) {
  const ids = parseSymptoms(description).map((s) => s.id)
  if (ids.includes('ear_pain') || ids.includes('ear_discharge')) return 'ear'
  if (ids.includes('sore_throat') || ids.includes('swallowing')) return 'throat'
  if (ids.includes('headache')) return 'head'
  return 'general'
}

export function buildQuestions(description) {
  const adaptive = adaptiveSets[symptomGroup(description)].map((q) => ({ ...q, adaptive: true }))
  return [...essential, ...adaptive]
}

export const essentialCount = essential.length

// Deterministic "AI" decision: emergency (112), ed (urgency), professional (call), selfcare.
export function decideOutcome(triage) {
  const a = triage.answers ?? {}
  const group = symptomGroup(triage.description)
  const unknowns = Object.values(a).filter((v) => v === 'unknown').length
  const confidence = Math.max(0.55, 0.93 - unknowns * 0.09)

  const emergency =
    a.breathing === 'yes' ||
    hasRedFlag(parseSymptoms(triage.description)) ||
    (triage.vitals && triage.vitals.spo2 < 92)
  if (emergency) return { outcome: 'emergency', confidence: 0.95, ...profiles.emergency }

  const topCause = rankCauses(parseSymptoms(triage.description))[0]?.cause
  const profile = topCause
    ? {
        ...profiles[group],
        condition: { pt: `Suspeita de ${topCause.name.pt.toLowerCase()}`, en: `Suspected ${topCause.name.en.toLowerCase()}` },
      }
    : profiles[group]
  if (unknowns >= 3) return { outcome: 'professional', confidence, ...profile }

  const urgent =
    a.pain >= 7 ||
    (a.fever === 'high' && ['3-7', '7+'].includes(a.onset)) ||
    a.ear_discharge === 'yes' ||
    a.swallow === 'no' ||
    a.sudden === 'yes' ||
    a.neck === 'yes'
  if (urgent) return { outcome: 'ed', confidence, priority: 'urgent', ...profile }

  const moderate = a.pain >= 4 || a.fever === 'high' || a.worsening === 'yes' || a.swallow === 'hard'
  if (moderate) return { outcome: 'professional', confidence, ...profile }

  return { outcome: 'selfcare', confidence, ...profile }
}
