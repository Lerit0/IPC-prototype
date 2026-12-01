import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Phone, TriangleAlert } from 'lucide-react'
import Screen from '../../components/Screen.jsx'
import VoiceInputButton from '../../components/VoiceInputButton.jsx'
import { useSettings } from '../../context/SettingsContext.jsx'
import { useSession } from '../../context/SessionContext.jsx'
import { commonSymptoms, hasRedFlag, parseSymptoms, symptoms } from '../../data/symptoms.js'

export default function SymptomSearch() {
  const { t, lang } = useSettings()
  const { search, setSearch } = useSession()
  const navigate = useNavigate()
  const [text, setText] = useState(search.text)
  const [notUnderstood, setNotUnderstood] = useState(false)

  function addCommon(id) {
    const label = symptoms[id][lang].toLowerCase()
    setText((current) => (current.trim() ? `${current.trim()}, ${label}` : symptoms[id][lang]))
    setNotUnderstood(false)
  }

  function submit(e) {
    e.preventDefault()
    const parsed = parseSymptoms(text)
    if (parsed.length === 0) {
      setNotUnderstood(true)
      return
    }
    setSearch({ text, symptoms: parsed })
    navigate(hasRedFlag(parsed) ? '/sintomas/grave' : '/sintomas/resultados')
  }

  return (
    <Screen header={{ title: t('nav.symptoms') }}>
      <form className="stack" onSubmit={submit} noValidate>
        <label htmlFor="symptom-text" className="title-xl">{t('symptoms.question')}</label>
        <div className={`textbox ${notUnderstood ? 'textbox--error' : ''}`}>
          <textarea
            id="symptom-text"
            rows={4}
            value={text}
            onChange={(e) => {
              setText(e.target.value)
              setNotUnderstood(false)
            }}
            placeholder={t('symptoms.placeholder')}
            aria-describedby={notUnderstood ? 'symptom-error' : undefined}
          />
          <VoiceInputButton onResult={(said) => setText(said)} fallbackText={t('symptoms.voiceSample')} />
        </div>
        {notUnderstood && (
          <p id="symptom-error" className="field-error" role="alert">{t('symptoms.notUnderstood')}</p>
        )}

        <div className="stack" style={{ gap: 'var(--sp-2)' }}>
          <span className="eyebrow">{t('symptoms.commonEyebrow')}</span>
          <div className="chip-row">
            {commonSymptoms.map((id) => (
              <button key={id} type="button" className="chip chip--add" onClick={() => addCommon(id)}>
                + {symptoms[id][lang]}
              </button>
            ))}
          </div>
        </div>

        <button className="btn btn--primary btn--block" type="submit" disabled={!text.trim()}>
          {t('symptoms.search')}
        </button>
      </form>

      <div className="card card--warn redflag-note">
        <div className="row" style={{ alignItems: 'flex-start' }}>
          <TriangleAlert size={22} color="var(--c-warn)" style={{ flex: 'none' }} aria-hidden="true" />
          <div className="grow stack" style={{ gap: 'var(--sp-2)' }}>
            <strong>{t('symptoms.redFlagTitle')}</strong>
            <span className="small">{t('symptoms.redFlagText')}</span>
            <button className="btn btn--danger" onClick={() => navigate('/chamada/112')}>
              <Phone size={18} aria-hidden="true" /> {t('symptoms.call112')}
            </button>
          </div>
        </div>
      </div>
    </Screen>
  )
}
