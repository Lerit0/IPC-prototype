import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { useSettings } from '../context/SettingsContext.jsx'

// Bottom sheet rendered inside the phone screen (not the browser window).
export default function Sheet({ title, onClose, children }) {
  const { t } = useSettings()
  const panelRef = useRef(null)

  useEffect(() => {
    panelRef.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="sheet" role="dialog" aria-modal="true" aria-label={title}>
      <button className="sheet__scrim" onClick={onClose} aria-label={t('common.close')} tabIndex={-1} />
      <div className="sheet__panel" ref={panelRef} tabIndex={-1}>
        <div className="row row--between">
          <h2 className="title-l">{title}</h2>
          <button className="icon-btn" onClick={onClose} aria-label={t('common.close')}>
            <X />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}
