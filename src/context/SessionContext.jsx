import { createContext, useContext, useMemo, useState } from 'react'
import { seedClinical, seedTriages } from '../data/history.js'

// In-memory state for one test session: the symptom search, the triage in progress, the
// triage history and the clinical data. Kept separate from Settings so a facilitator can
// reload the page to reset a participant.
const SessionContext = createContext(null)

const emptyTriage = { description: '', answers: {}, prefilled: {}, vitals: null, result: null, method: 'questionnaire' }

let nextId = 1
const newId = (prefix) => `${prefix}${Date.now().toString(36)}${nextId++}`

export function SessionProvider({ children }) {
  const [search, setSearch] = useState({ text: '', symptoms: [] })
  const [triage, setTriage] = useState(emptyTriage)
  const [pastTriages, setPastTriages] = useState(seedTriages)
  const [clinical, setClinical] = useState(seedClinical)

  const value = useMemo(
    () => ({
      search,
      setSearch,
      triage,
      updateTriage: (patch) => setTriage((t) => ({ ...t, ...patch })),
      setAnswer: (id, value) => setTriage((t) => ({ ...t, answers: { ...t.answers, [id]: value } })),
      resetTriage: (patch = {}) => setTriage({ ...emptyTriage, ...patch }),

      pastTriages,
      // Saves the finished triage in the history. Re-submitting the same triage (after editing
      // an answer) updates its entry instead of adding a second one.
      saveTriage: () => {
        if (!triage.result) return
        const id = triage.savedId ?? newId('t')
        const entry = {
          id,
          date: null, // today
          method: triage.method,
          description: triage.description,
          answers: triage.answers,
          vitals: triage.vitals,
          result: triage.result,
          rating: null,
        }
        setPastTriages((list) =>
          triage.savedId ? list.map((e) => (e.id === id ? { ...entry, rating: e.rating } : e)) : [entry, ...list],
        )
        setTriage((t) => ({ ...t, savedId: id }))
      },
      rateTriage: (id, rating) =>
        setPastTriages((list) => list.map((e) => (e.id === id ? { ...e, rating } : e))),

      clinical,
      addClinicalItem: (section, text) =>
        setClinical((c) => ({ ...c, [section]: [...c[section], { id: newId('c'), text }] })),
      removeClinicalItem: (section, id) =>
        setClinical((c) => ({ ...c, [section]: c[section].filter((item) => item.id !== id) })),
    }),
    [search, triage, pastTriages, clinical],
  )

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
}

export function useSession() {
  return useContext(SessionContext)
}
