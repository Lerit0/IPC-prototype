import { useNavigate } from 'react-router-dom'
import { Phone } from 'lucide-react'
import Screen from '../../components/Screen.jsx'
import Collapsible from '../../components/Collapsible.jsx'
import { useSettings } from '../../context/SettingsContext.jsx'

// Frequently asked questions, grouped, each answer collapsed so the list is quick to scan.
export default function Faq() {
  const { t } = useSettings()
  const navigate = useNavigate()
  const groups = t('faq.groups')

  return (
    <Screen header={{ title: t('faq.title'), back: '/perfil' }}>
      <p className="muted">{t('faq.intro')}</p>

      {groups.map((group) => (
        <section className="stack" key={group.title} aria-label={group.title} style={{ gap: 'var(--sp-2)' }}>
          <h2 className="eyebrow">{group.title}</h2>
          <div className="card faq">
            {group.items.map((item) => (
              <Collapsible key={item.q} summary={item.q} className="collapsible--faq">
                {item.a.split('\n').map((line) => <p key={line}>{line}</p>)}
              </Collapsible>
            ))}
          </div>
        </section>
      ))}

      <section className="card card--warn stack" style={{ gap: 'var(--sp-2)' }}>
        <strong>{t('faq.stillTitle')}</strong>
        <p className="small">{t('faq.stillText')}</p>
        <button className="btn btn--secondary btn--block" onClick={() => navigate('/chamada/sns24')}>
          <Phone size={18} aria-hidden="true" /> {t('home.sns24')} · 808 24 24 24
        </button>
      </section>
    </Screen>
  )
}
