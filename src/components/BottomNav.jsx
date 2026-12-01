import { NavLink } from 'react-router-dom'
import { BriefcaseMedical, History, House, Search, UserRound } from 'lucide-react'
import { useSettings } from '../context/SettingsContext.jsx'

// Triage is the app's main task, so it sits in the middle with an accent colour.
const items = [
  { to: '/', key: 'nav.home', Icon: House, end: true },
  { to: '/sintomas', key: 'nav.symptoms', Icon: Search },
  { to: '/triagem', key: 'nav.triage', Icon: BriefcaseMedical, primary: true },
  { to: '/historico', key: 'nav.history', Icon: History },
  { to: '/perfil', key: 'nav.profile', Icon: UserRound },
]

export default function BottomNav() {
  const { t } = useSettings()
  return (
    <nav className="bottomnav" aria-label="Principal">
      {items.map(({ to, key, Icon, end, primary }) => (
        <NavLink key={to} to={to} end={end} className={`bottomnav__item ${primary ? 'bottomnav__item--primary' : ''}`}>
          {primary ? (
            <span className="bottomnav__fab"><Icon size={26} aria-hidden="true" /></span>
          ) : (
            <Icon size={22} aria-hidden="true" />
          )}
          <span>{t(key)}</span>
        </NavLink>
      ))}
    </nav>
  )
}
