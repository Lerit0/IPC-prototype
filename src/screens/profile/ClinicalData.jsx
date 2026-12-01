import { useState } from 'react'
import { BadgeCheck, Info, Lock, RefreshCw } from 'lucide-react'
import Screen from '../../components/Screen.jsx'
import Sheet from '../../components/Sheet.jsx'
import { useSettings } from '../../context/SettingsContext.jsx'
import { useSession } from '../../context/SessionContext.jsx'
import { clinicalSyncedAt, itemDetail, itemLabel } from '../../data/history.js'
import { formatDate } from '../../data/format.js'

const sections = ['conditions', 'medication', 'allergies']

// The clinical history reused by every triage. It comes from the patient's SNS record, so it
// is read-only here: a wrong item is corrected by the family doctor, not typed by the user.
export default function ClinicalData() {
  const { t, lang } = useSettings()
  const { clinical } = useSession()
  const [explaining, setExplaining] = useState(false)

  return (
    <Screen header={{ title: t('profile.clinicalTitle'), back: '/perfil' }}>
      <section className="card sns-source" aria-labelledby="sns-title">
        <span className="icon-bubble"><BadgeCheck size={22} aria-hidden="true" /></span>
        <div className="grow stack" style={{ gap: 2 }}>
          <strong id="sns-title">{t('profile.snsSource')}</strong>
          <span className="small muted row" style={{ gap: 4 }}>
            <RefreshCw size={14} aria-hidden="true" /> {t('profile.syncedAt', { date: formatDate(clinicalSyncedAt, lang, t) })}
          </span>
        </div>
      </section>

      <p className="disclaimer">
        <Info size={16} aria-hidden="true" /> {t('profile.clinicalNote')}
      </p>

      {sections.map((section) => (
        <section className="card" key={section} aria-labelledby={`sec-${section}`}>
          <div className="row row--between">
            <h2 id={`sec-${section}`} className="title-l">{t(`triage.${section}`)}</h2>
            <span className="badge badge--outline row" style={{ gap: 4 }}>
              <Lock size={12} aria-hidden="true" /> {t('profile.readOnly')}
            </span>
          </div>
          {clinical[section].length ? (
            <ul className="item-list">
              {clinical[section].map((item) => (
                <li key={item.id} className="item-list__rich">
                  <span>{itemLabel(item, lang)}</span>
                  {itemDetail(item, lang) && <span className="small muted">{itemDetail(item, lang)}</span>}
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">{t(`profile.empty.${section}`)}</p>
          )}
        </section>
      ))}

      <button className="btn btn--secondary btn--block" onClick={() => setExplaining(true)}>
        {t('profile.wrongData')}
      </button>

      {explaining && (
        <Sheet title={t('profile.wrongDataTitle')} onClose={() => setExplaining(false)}>
          <p>{t('profile.wrongDataText')}</p>
          <p className="disclaimer"><Info size={14} aria-hidden="true" /> {t('profile.wrongDataTriage')}</p>
          <button className="btn btn--primary btn--block" onClick={() => setExplaining(false)}>
            {t('common.understood')}
          </button>
        </Sheet>
      )}
    </Screen>
  )
}
