// Past triages for the mock logged-in user, so the History tab and Home card have content.
// The participant's own triage is added on top of these during the session.
import { referral } from './referral.js'

export const seedTriages = [
  {
    id: 'h3',
    date: '2026-10-12',
    method: 'questionnaire',
    description: {
      pt: 'Tenho o nariz entupido e tosse há 3 dias',
      en: 'I’ve had a blocked nose and a cough for 3 days',
    },
    answers: { breathing: 'no', pain: 2, onset: '3-7', fever: 'no', history: 'yes', worse_effort: 'no', worsening: 'no' },
    vitals: null,
    result: {
      outcome: 'selfcare',
      confidence: 0.91,
      condition: { pt: 'Suspeita de constipação', en: 'Suspected common cold' },
      specialty: { pt: 'Medicina Geral e Familiar', en: 'General practice' },
    },
    followUp: {
      pt: 'Recomendados cuidados em casa. Sem contactos posteriores.',
      en: 'Home care recommended. No follow-up contacts.',
    },
    rating: null,
  },
  {
    id: 'h2',
    date: '2026-08-19',
    method: 'voice',
    description: {
      pt: 'Dói-me muito o ouvido esquerdo e sai pus',
      en: 'My left ear hurts a lot and there’s pus coming out',
    },
    answers: {
      breathing: 'no', pain: 8, onset: 'today', fever: 'low', history: 'yes',
      ear_side: 'one', ear_discharge: 'yes', ear_hearing: 'yes',
    },
    vitals: { bpm: 96, spo2: 98, at: '15:12' },
    result: {
      outcome: 'ed',
      confidence: 0.86,
      condition: { pt: 'Suspeita de otite aguda', en: 'Suspected acute ear infection' },
      specialty: { pt: 'Otorrinolaringologia', en: 'ENT' },
    },
    hospital: referral.hospital,
    transport: 'own',
    admissionCode: 'U-3196',
    followUp: {
      pt: 'Foi pelos seus meios. Atendido na urgência às 16:40.',
      en: 'Went by own means. Seen at the emergency department at 16:40.',
    },
    rating: { score: 6, comment: '' },
  },
  {
    id: 'h1',
    date: '2026-03-04',
    method: 'questionnaire',
    description: {
      pt: 'Vómitos e diarreia desde ontem, sinto-me muito cansado',
      en: 'Vomiting and diarrhoea since yesterday, I feel very tired',
    },
    answers: { breathing: 'no', pain: 4, onset: '1-2', fever: 'low', history: 'yes', worse_effort: 'no', worsening: 'unknown' },
    vitals: null,
    result: {
      outcome: 'professional',
      confidence: 0.74,
      condition: { pt: 'Suspeita de gastroenterite', en: 'Suspected gastroenteritis' },
      specialty: { pt: 'Medicina Geral e Familiar', en: 'General practice' },
    },
    followUp: {
      pt: 'Um enfermeiro ligou 9 minutos depois e recomendou hidratação e vigilância.',
      en: 'A nurse called back 9 minutes later and recommended fluids and monitoring.',
    },
    rating: { score: 5, comment: '' },
  },
]

// Clinical data from the patient's SNS health record (read-only in Perfil → Dados clínicos).
// The app belongs to the SNS, so it reads this instead of asking the user to type it.
export const seedClinical = {
  conditions: [
    {
      id: 'c1', pt: 'Hipertensão arterial', en: 'High blood pressure',
      detail: { pt: 'Diagnosticada em 2019 · Medicina Geral e Familiar', en: 'Diagnosed in 2019 · General practice' },
    },
  ],
  medication: [
    {
      id: 'm1', pt: 'Lisinopril 10 mg', en: 'Lisinopril 10 mg',
      detail: { pt: '1 comprimido por dia, de manhã · receita ativa', en: '1 tablet a day, in the morning · active prescription' },
    },
  ],
  allergies: [],
}

// When the record was last synchronised with the SNS.
export const clinicalSyncedAt = '2026-11-28'

// Seed entries are bilingual; things the user typed are plain strings.
export function localized(value, lang) {
  if (value == null) return ''
  return typeof value === 'string' ? value : value[lang] ?? value.pt
}

export function itemLabel(item, lang) {
  return item.text ?? item[lang] ?? item.pt
}

export function itemDetail(item, lang) {
  return item.detail ? localized(item.detail, lang) : ''
}
