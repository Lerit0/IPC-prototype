import { Link } from 'react-router-dom'
import { AudioLines, ChevronRight, ClipboardList, Star } from 'lucide-react'
import Screen from '../../components/Screen.jsx'
import PriorityBadge from '../../components/PriorityBadge.jsx'
import { useSettings } from '../../context/SettingsContext.jsx'
import { useSession } from '../../context/SessionContext.jsx'
import { formatDate } from '../../data/format.js'
import { localized } from '../../data/history.js'

export function MethodLabel({ method }) {
  const { t } = useSettings()
  const Icon = method === 'voice' ? AudioLines : ClipboardList
  return (
    <span className="row small muted" style={{ gap: 4 }}>
      <Icon size={14} aria-hidden="true" /> {t(`history.method.${method}`)}
    </span>
  )
}

export default function History() {
  const { t, lang } = useSettings()
  const { pastTriages } = useSession()

  return (
    <Screen header={{ title: t('history.title') }}>
      <p className="muted">{t('history.intro')}</p>
      {pastTriages.length === 0 && <p className="card muted">{t('history.empty')}</p>}
      <ul className="history-list">
        {pastTriages.map((entry) => (
          <li key={entry.id}>
            <Link to={`/historico/${entry.id}`} className="card card--link history-entry">
              <div className="row row--between">
                <span className="eyebrow">{formatDate(entry.date, lang, t)}</span>
                <PriorityBadge outcome={entry.result.outcome} />
              </div>
              <div className="row">
                <div className="grow stack" style={{ gap: 4 }}>
                  <h2 className="title-l">{entry.result.condition[lang]}</h2>
                  <p className="small muted history-entry__desc">“{localized(entry.description, lang)}”</p>
                  <div className="row" style={{ gap: 'var(--sp-3)', flexWrap: 'wrap' }}>
                    <MethodLabel method={entry.method} />
                    {entry.rating ? (
                      <span className="row small muted" style={{ gap: 4 }}>
                        <Star size={14} aria-hidden="true" /> {t('rating.short', { n: entry.rating.score })}
                      </span>
                    ) : (
                      entry.date && <span className="badge">{t('rating.pending')}</span>
                    )}
                  </div>
                </div>
                <ChevronRight aria-hidden="true" />
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </Screen>
  )
}
