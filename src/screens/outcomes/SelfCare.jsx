import { Navigate, useNavigate } from 'react-router-dom'
import { House, TriangleAlert } from 'lucide-react'
import Screen from '../../components/Screen.jsx'
import TriageReport from '../../components/TriageReport.jsx'
import { useSettings } from '../../context/SettingsContext.jsx'
import { useSession } from '../../context/SessionContext.jsx'
import { parseSymptoms, rankCauses } from '../../data/symptoms.js'

export default function SelfCare() {
  const { t, lang } = useSettings()
  const { triage, resetTriage } = useSession()
  const navigate = useNavigate()

  if (!triage.result) return <Navigate to="/triagem" replace />
  const cause = rankCauses(parseSymptoms(triage.description))[0]?.cause
  const care = cause ? cause.homeCare[lang] : t('selfcare.genericCare')
  const warnings = cause ? cause.seekHelp[lang] : t('selfcare.genericWarnings')

  return (
    <Screen header={{ title: t('symptoms.resultTitle'), back: '/' }}>
      <section className="card selfcare" aria-labelledby="sc-title">
        <span className="icon-bubble icon-bubble--ok"><House size={22} aria-hidden="true" /></span>
        <h2 id="sc-title" className="title-xl">{t('selfcare.title')}</h2>
        <p>{t('selfcare.text')}</p>
      </section>

      <section className="card">
        <h2 className="title-l">{t('symptoms.homeCare')}</h2>
        <ul className="bullet-list">{care.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>

      <section className="card card--warn">
        <h2 className="title-l row" style={{ gap: 'var(--sp-2)' }}>
          <TriangleAlert size={22} color="var(--c-warn)" aria-hidden="true" /> {t('symptoms.seekHelp')}
        </h2>
        <ul className="bullet-list">{warnings.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>

      <TriageReport />

      <button
        className="btn btn--primary btn--block"
        onClick={() => {
          resetTriage()
          navigate('/triagem')
        }}
      >
        {t('selfcare.repeat')}
      </button>
      <button className="btn btn--secondary btn--block" onClick={() => navigate('/sintomas')}>
        {t('selfcare.search')}
      </button>
    </Screen>
  )
}
