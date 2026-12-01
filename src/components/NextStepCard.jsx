import { useNavigate } from 'react-router-dom'
import { AudioLines } from 'lucide-react'
import { useSession } from '../context/SessionContext.jsx'
import { useSettings } from '../context/SettingsContext.jsx'

// Bridge from the Symptom Knowledge Center to the questionnaire: carries the described
// symptoms over so the user doesn't have to repeat them.
export default function NextStepCard() {
  const { t } = useSettings()
  const { search, resetTriage } = useSession()
  const navigate = useNavigate()

  function startTriage() {
    resetTriage({ description: search.text, fromSearch: true })
    navigate('/triagem')
  }

  return (
    <section className="card" aria-labelledby="next-step">
      <span className="eyebrow">{t('symptoms.nextEyebrow')}</span>
      <h2 id="next-step" className="title-l">{t('symptoms.nextTitle')}</h2>
      <p className="muted small">{t('symptoms.nextText')}</p>
      <button className="btn btn--primary btn--block" onClick={startTriage}>
        {t('symptoms.doTriage')}
      </button>
      <button
        className="btn btn--secondary btn--block"
        onClick={() => {
          resetTriage({ description: search.text, fromSearch: true, method: 'voice' })
          navigate('/assistente')
        }}
      >
        <AudioLines size={18} aria-hidden="true" /> {t('symptoms.talkAssistant')}
      </button>
    </section>
  )
}
