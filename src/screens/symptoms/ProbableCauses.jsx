import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { ChevronRight, Info, Plus } from 'lucide-react'
import Screen from '../../components/Screen.jsx'
import SymptomChip from '../../components/SymptomChip.jsx'
import NextStepCard from '../../components/NextStepCard.jsx'
import Sheet from '../../components/Sheet.jsx'
import { useSettings } from '../../context/SettingsContext.jsx'
import { useSession } from '../../context/SessionContext.jsx'
import { hasRedFlag, rankCauses, symptoms } from '../../data/symptoms.js'

export default function ProbableCauses() {
  const { t, lang } = useSettings()
  const { search, setSearch } = useSession()
  const navigate = useNavigate()
  const [adding, setAdding] = useState(false)

  if (search.symptoms.length === 0 && !search.text) return <Navigate to="/sintomas" replace />

  const list = search.symptoms
  const ranked = rankCauses(list)
  const addable = Object.keys(symptoms).filter((id) => !list.some((s) => s.id === id))

  function update(next) {
    setSearch({ ...search, symptoms: next })
    if (hasRedFlag(next)) navigate('/sintomas/grave', { replace: true })
  }

  return (
    <Screen header={{ title: t('symptoms.causesTitle'), back: '/sintomas' }}>
      <section className="stack" style={{ gap: 'var(--sp-2)' }} aria-labelledby="understood">
        <h2 id="understood" className="eyebrow">{t('symptoms.understood')}</h2>
        <div className="chip-row">
          {list.map((s) => (
            <SymptomChip key={s.id} {...s} onRemove={() => update(list.filter((x) => x.id !== s.id))} />
          ))}
          <button className="chip chip--add" onClick={() => setAdding(true)}>
            <Plus size={14} aria-hidden="true" /> {t('symptoms.add')}
          </button>
        </div>
      </section>

      <p className="disclaimer">
        <Info size={16} aria-hidden="true" /> {t('symptoms.disclaimer')}
      </p>

      <section className="stack" aria-label={t('symptoms.causesTitle')} aria-live="polite">
        {ranked.length === 0 && <p className="muted">{t('symptoms.noCauses')}</p>}
        {ranked.map(({ cause, matches }) => (
          <Link key={cause.id} to={`/sintomas/causa/${cause.id}`} className="card card--link cause-card">
            <div className="row">
              <div className="grow stack" style={{ gap: 4 }}>
                <h3 className="title-l">{cause.name[lang]}</h3>
                <span className="cause-card__meta">
                  <span className="match-dots" aria-hidden="true">
                    {list.map((_, i) => (
                      <span key={i} className={i < matches ? 'on' : ''} />
                    ))}
                  </span>
                  {t('symptoms.matches', { n: matches, total: list.length })} · {t(`symptoms.freq.${cause.frequency}`)}
                </span>
                <p className="muted small">{cause.short[lang]}</p>
              </div>
              <ChevronRight aria-hidden="true" />
            </div>
          </Link>
        ))}
      </section>

      <NextStepCard />

      {adding && (
        <Sheet title={t('symptoms.addTitle')} onClose={() => setAdding(false)}>
          <div className="chip-row">
            {addable.map((id) => (
              <button
                key={id}
                className="chip chip--add"
                onClick={() => {
                  setAdding(false)
                  update([...list, { id, duration: null }])
                }}
              >
                + {symptoms[id][lang]}
              </button>
            ))}
          </div>
        </Sheet>
      )}
    </Screen>
  )
}
