import { useEffect, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { CircleCheck, LoaderCircle } from 'lucide-react'
import AppHeader from '../../components/AppHeader.jsx'
import AIBadge from '../../components/AIBadge.jsx'
import { useSettings } from '../../context/SettingsContext.jsx'
import { useSession } from '../../context/SessionContext.jsx'

import { outcomeRoutes } from '../../data/outcomes.js'

const steps = ['triage.analysing1', 'triage.analysing2', 'triage.analysing3']

// Short, honest wait: shows what the system is doing instead of a bare spinner.
export default function Analysing() {
  const { t } = useSettings()
  const { triage, saveTriage } = useSession()
  const navigate = useNavigate()
  const fast = triage.result?.outcome === 'emergency'
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (!triage.result) return
    const id = setInterval(() => setStep((s) => s + 1), fast ? 400 : 900)
    return () => clearInterval(id)
  }, [triage.result, fast])

  useEffect(() => {
    if (step < steps.length) return
    saveTriage() // goes into Histórico and the Home "last triage" card
    navigate(outcomeRoutes[triage.result.outcome], { replace: true })
  }, [step]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!triage.result) return <Navigate to="/triagem" replace />

  return (
    <div className="screen">
      <AppHeader title={t('nav.triage')} />
      <main className="screen__body analysing" data-read-root aria-live="polite">
        <AIBadge labelKey="triage.aiAnalysis" />
        <h2 className="title-xl">{t('triage.analysingTitle')}</h2>
        <ul className="analysing__steps">
          {steps.map((key, i) => (
            <li key={key} className={i < step ? 'done' : i === step ? 'active' : ''}>
              {i < step ? <CircleCheck size={22} aria-hidden="true" /> : <LoaderCircle size={22} className={i === step ? 'spin' : ''} aria-hidden="true" />}
              {t(key)}
            </li>
          ))}
        </ul>
      </main>
    </div>
  )
}
