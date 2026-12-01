import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { Phone, TriangleAlert } from 'lucide-react'
import Screen from '../../components/Screen.jsx'
import SymptomChip from '../../components/SymptomChip.jsx'
import Sheet from '../../components/Sheet.jsx'
import { useSettings } from '../../context/SettingsContext.jsx'
import { useSession } from '../../context/SessionContext.jsx'
import { hasRedFlag, symptoms } from '../../data/symptoms.js'

// Red-flag screen: no probable causes are shown so the user isn't delayed from getting help.
export default function SeriousSymptoms() {
  const { t } = useSettings()
  const { search, setSearch, resetTriage } = useSession()
  const navigate = useNavigate()
  const [confirming, setConfirming] = useState(false)

  if (search.symptoms.length === 0) return <Navigate to="/sintomas" replace />

  function remove(id) {
    const next = search.symptoms.filter((s) => s.id !== id)
    setSearch({ ...search, symptoms: next })
    // The user corrected a misread symptom: if no red flag remains, show causes instead.
    if (!hasRedFlag(next)) navigate(next.length ? '/sintomas/resultados' : '/sintomas', { replace: true })
  }

  function startTriage() {
    resetTriage({ description: search.text, fromSearch: true })
    navigate('/triagem')
  }

  return (
    <Screen header={{ title: t('symptoms.resultTitle'), back: '/sintomas' }}>
      <section className="stack" style={{ gap: 'var(--sp-2)' }} aria-labelledby="understood">
        <h2 id="understood" className="eyebrow">{t('symptoms.understood')}</h2>
        <div className="chip-row">
          {search.symptoms.map((s) => (
            <SymptomChip key={s.id} {...s} urgent={symptoms[s.id]?.redFlag} onRemove={() => remove(s.id)} />
          ))}
        </div>
      </section>

      <section className="card card--urgent" role="alert" aria-labelledby="serious-title">
        <span className="eyebrow row" style={{ gap: 6, color: 'var(--c-urgent)' }}>
          <TriangleAlert size={16} aria-hidden="true" /> {t('symptoms.attention')}
        </span>
        <h2 id="serious-title" className="title-xl">{t('symptoms.seriousTitle')}</h2>
        <p>{t('symptoms.seriousText')}</p>
        <button className="btn btn--danger btn--block btn--xl" onClick={() => navigate('/chamada/112')}>
          <Phone size={20} aria-hidden="true" /> {t('symptoms.call112')}
        </button>
        <button className="btn btn--danger-outline btn--block" onClick={startTriage}>
          {t('symptoms.triageNow')}
        </button>
      </section>

      <button className="quiet-link" onClick={() => setConfirming(true)}>{t('symptoms.seeAnyway')}</button>

      {/* Friction on purpose: the user keeps autonomy, but has to confirm before skipping help. */}
      {confirming && (
        <Sheet title={t('symptoms.confirmTitle')} onClose={() => setConfirming(false)}>
          <p>{t('symptoms.confirmText')}</p>
          <button className="btn btn--danger btn--block" onClick={() => navigate('/chamada/112')}>
            <Phone size={18} aria-hidden="true" /> {t('symptoms.call112')}
          </button>
          <button className="btn btn--secondary btn--block" onClick={() => navigate('/sintomas/resultados')}>
            {t('symptoms.confirmContinue')}
          </button>
        </Sheet>
      )}
    </Screen>
  )
}
