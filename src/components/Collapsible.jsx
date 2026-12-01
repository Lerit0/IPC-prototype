import { useId, useState } from 'react'
import { ChevronDown } from 'lucide-react'

// Secondary information that shouldn't compete with the main action (lo-fi: "Ver sintomas e relatório").
// The body is only rendered while open: a CSS `display` on it would override the `hidden` attribute.
export default function Collapsible({ summary, children, defaultOpen = false, className = '' }) {
  const [open, setOpen] = useState(defaultOpen)
  const id = useId()
  return (
    <div className={`collapsible ${open ? 'collapsible--open' : ''} ${className}`}>
      <button className="collapsible__toggle" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
        <span>{summary}</span>
        <ChevronDown size={20} aria-hidden="true" className={open ? 'rot' : ''} />
      </button>
      {open && (
        <div id={id} className="collapsible__body">
          {children}
        </div>
      )}
    </div>
  )
}
