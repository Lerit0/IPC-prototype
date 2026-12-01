import { useState } from 'react'
import { Info, Plus, X } from 'lucide-react'
import Screen from '../../components/Screen.jsx'
import Sheet from '../../components/Sheet.jsx'
import { useSettings } from '../../context/SettingsContext.jsx'
import { useSession } from '../../context/SessionContext.jsx'
import { itemLabel } from '../../data/history.js'

const sections = ['conditions', 'medication', 'allergies']

// The clinical history reused by every triage, so users don't type it again (report feature).
export default function ClinicalData() {
  const { t, lang } = useSettings()
  const { clinical, addClinicalItem, removeClinicalItem } = useSession()
  const [adding, setAdding] = useState(null) // section being added to
  const [text, setText] = useState('')

  function save() {
    if (!text.trim()) return
    addClinicalItem(adding, text.trim())
    setAdding(null)
    setText('')
  }

  return (
    <Screen header={{ title: t('profile.clinicalTitle'), back: '/perfil' }}>
      <p className="disclaimer">
        <Info size={16} aria-hidden="true" /> {t('profile.clinicalNote')}
      </p>

      {sections.map((section) => (
        <section className="card" key={section} aria-labelledby={`sec-${section}`}>
          <h2 id={`sec-${section}`} className="title-l">{t(`triage.${section}`)}</h2>
          {clinical[section].length ? (
            <ul className="item-list">
              {clinical[section].map((item) => (
                <li key={item.id}>
                  <span className="grow">{itemLabel(item, lang)}</span>
                  <button
                    className="icon-btn"
                    onClick={() => removeClinicalItem(section, item.id)}
                    aria-label={t('profile.removeItem', { name: itemLabel(item, lang) })}
                  >
                    <X size={20} />
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">{t(`profile.empty.${section}`)}</p>
          )}
          <button className="btn btn--secondary btn--block" onClick={() => setAdding(section)}>
            <Plus size={18} aria-hidden="true" /> {t(`profile.add.${section}`)}
          </button>
        </section>
      ))}

      {adding && (
        <Sheet title={t(`profile.add.${adding}`)} onClose={() => setAdding(null)}>
          <div className="textbox">
            <textarea
              rows={2}
              autoFocus
              aria-label={t(`profile.add.${adding}`)}
              placeholder={t(`profile.placeholder.${adding}`)}
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
          </div>
          <button className="btn btn--primary btn--block" disabled={!text.trim()} onClick={save}>
            {t('profile.save')}
          </button>
        </Sheet>
      )}
    </Screen>
  )
}
