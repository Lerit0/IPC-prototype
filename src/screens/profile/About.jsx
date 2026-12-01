import { Accessibility, BadgeCheck, GraduationCap, ShieldCheck, Sparkles, TriangleAlert } from 'lucide-react'
import Screen from '../../components/Screen.jsx'
import Logo from '../../components/Logo.jsx'
import { useSettings } from '../../context/SettingsContext.jsx'
import pkg from '../../../package.json'

// What the app is, who made it and its limits.
export default function About() {
  const { t } = useSettings()
  const points = [
    { Icon: BadgeCheck, title: t('about.clinicalTitle'), text: t('about.clinicalText') },
    { Icon: Sparkles, title: t('about.aiTitle'), text: t('about.aiText') },
    { Icon: ShieldCheck, title: t('about.privacyTitle'), text: t('about.privacyText') },
    { Icon: Accessibility, title: t('about.a11yTitle'), text: t('about.a11yText') },
  ]

  return (
    <Screen header={{ title: t('about.title'), back: '/perfil' }}>
      <section className="card about-hero">
        <Logo size={56} />
        <h2 className="title-xl">{t('app.name')}</h2>
        <p className="muted">{t('about.tagline')}</p>
        <span className="badge badge--outline">{t('about.version', { v: pkg.version })}</span>
      </section>

      <p>{t('about.text')}</p>

      <section className="card about-points">
        {points.map(({ Icon, title, text }) => (
          <div className="about-point" key={title}>
            <span className="icon-bubble"><Icon size={20} aria-hidden="true" /></span>
            <div className="grow stack" style={{ gap: 2 }}>
              <strong>{title}</strong>
              <span className="small muted">{text}</span>
            </div>
          </div>
        ))}
      </section>

      <section className="card card--warn">
        <p className="row" style={{ gap: 'var(--sp-2)', alignItems: 'flex-start' }}>
          <TriangleAlert size={20} color="var(--c-warn)" style={{ flex: 'none' }} aria-hidden="true" />
          <span className="small">{t('about.disclaimer')}</span>
        </p>
      </section>

      <section className="card stack" style={{ gap: 'var(--sp-2)' }}>
        <span className="eyebrow row" style={{ gap: 6 }}><GraduationCap size={16} aria-hidden="true" /> {t('about.projectEyebrow')}</span>
        <p className="small">{t('about.projectText')}</p>
        <p className="small muted">{t('about.credits')}</p>
      </section>
    </Screen>
  )
}
