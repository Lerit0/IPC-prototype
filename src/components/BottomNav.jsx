import { NavLink } from 'react-router-dom'
import { BriefcaseMedical, History, House, Search, UserRound } from 'lucide-react'
import { useSettings } from '../context/SettingsContext.jsx'

const items = [
  { to: '/', key: 'nav.home', Icon: House, end: true },
  { to: '/triagem', key: 'nav.triage', Icon: BriefcaseMedical },
  { to: '/sintomas', key: 'nav.symptoms', Icon: Search },
  { to: '/historico', key: 'nav.history', Icon: History },
  { to: '/perfil', key: 'nav.profile', Icon: UserRound },
]

export default function BottomNav() {
  const { t } = useSettings()
  return (
    <nav className="bottomnav" aria-label="Principal">
      {items.map(({ to, key, Icon, end }) => (
        <NavLink key={to} to={to} end={end} className="bottomnav__item">
          <Icon size={22} aria-hidden="true" />
          <span>{t(key)}</span>
        </NavLink>
      ))}
    </nav>
  )
}
