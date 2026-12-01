import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { AudioLines, Info } from 'lucide-react'
import Screen from '../../components/Screen.jsx'
import ProgressPhases from '../../components/ProgressPhases.jsx'
import VoiceInputButton from '../../components/VoiceInputButton.jsx'
import WearableCard from '../../components/WearableCard.jsx'
import { useSettings } from '../../context/SettingsContext.jsx'
import { useSession } from '../../context/SessionContext.jsx'
import { hasRedFlag, parseSymptoms } from '../../data/symptoms.js'
import { decideOutcome } from '../../data/questions.js'

export default function Describe() {
  const { t } = useSettings()
  const { triage, updateTriage, resetTriage } = useSession()
  const navigate = useNavigate()

  // A submitted triage is locked: opening Triagem again starts a new one.
  useEffect(() => {
    if (triage.submitted) resetTriage()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  function next() {
    updateTriage({ method: 'questionnaire' })
    // Red-flag symptoms in the description skip straight to the decision.
    if (hasRedFlag(parseSymptoms(triage.description))) {
      updateTriage({ result: decideOutcome(triage) })
      navigate('/triagem/analise')
      return
    }
    navigate('/triagem/pergunta/0')
  }

  return (
    <Screen
      header={{ title: t('nav.triage') }}
      footer={
        <button className="btn btn--primary btn--block" disabled={!triage.description.trim()} onClick={next}>
          {t('common.continue')}
        </button>
      }
    >
      <ProgressPhases phase="first" value={0.15} />
      <label htmlFor="describe" className="title-xl">{t('triage.describeTitle')}</label>
      {triage.fromSearch && (
        <p className="disclaimer">
          <Info size={16} aria-hidden="true" /> {t('triage.fromSearch')}
        </p>
      )}
      <div className="textbox">
        <textarea
          id="describe"
          rows={4}
          value={triage.description}
          onChange={(e) => updateTriage({ description: e.target.value })}
          placeholder={t('triage.describePlaceholder')}
        />
        <VoiceInputButton
          onResult={(said) => updateTriage({ description: said })}
          fallbackText={t('triage.voiceSample')}
        />
      </div>
      <WearableCard vitals={triage.vitals} onChange={(vitals) => updateTriage({ vitals })} />
      <button
        className="btn btn--ghost assistant-link"
        onClick={() => {
          updateTriage({ method: 'voice' })
          navigate('/assistente')
        }}
      >
        <AudioLines size={18} aria-hidden="true" /> {t('assistant.preferTalking')}
      </button>
    </Screen>
  )
}
