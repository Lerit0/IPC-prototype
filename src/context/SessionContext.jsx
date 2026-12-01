import { createContext, useContext, useMemo, useState } from 'react'
import { seedClinical, seedTriages } from '../data/history.js'

// In-memory state for one test session: the symptom search, the triage in progress and the
// triage history. Clinical data is read-only (it comes from the SNS record). Kept separate
// from Settings so a facilitator can reload the page to reset a participant.
const SessionContext = createContext(null)

const emptyTriage = { description: '', answers: {}, prefilled: {}, vitals: null, result: null, method: 'questionnaire' }

let nextId = 1
const newId = (prefix) => `${prefix}${Date.now().toString(36)}${nextId++}`

export function SessionProvider({ children }) {
  const [search, setSearch] = useState({ text: '', symptoms: [] })
  const [triage, setTriage] = useState(emptyTriage)
  const [pastTriages, setPastTriages] = useState(seedTriages)

  const value = useMemo(
    () => ({
      search,
      setSearch,
      triage,
      updateTriage: (patch) => setTriage((t) => ({ ...t, ...patch })),
      setAnswer: (id, value) => setTriage((t) => ({ ...t, answers: { ...t.answers, [id]: value } })),
      resetTriage: (patch = {}) => setTriage({ ...emptyTriage, ...patch }),

      pastTriages,
      // Saves the finished triage in the history and locks it: once submitted, its answers can
      // no longer be changed (the user confirmed this before sending).
      saveTriage: () => {
        if (!triage.result || triage.savedId) return
        const id = newId('t')
        const submittedAt = new Date().toISOString()
        const entry = {
          id,
          date: null, // today
          submittedAt,
          method: triage.method,
          description: triage.description,
          answers: triage.answers,
          vitals: triage.vitals,
          result: triage.result,
          rating: null,
        }
        setPastTriages((list) => [entry, ...list])
        setTriage((t) => ({ ...t, savedId: id, submitted: true, submittedAt }))
      },
      rateTriage: (id, rating) =>
        setPastTriages((list) => list.map((e) => (e.id === id ? { ...e, rating } : e))),

      // Read-only: it comes from the patient's SNS record, not from what the user types.
      clinical: seedClinical,
    }),
    [search, triage, pastTriages],
  )

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
}

export function useSession() {
  return useContext(SessionContext)
}
