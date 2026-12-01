import { useId, useState } from 'react'
import { ChevronDown } from 'lucide-react'

// Secondary information that shouldn't compete with the main action (lo-fi: "Ver sintomas e relatório").
export default function Collapsible({ summary, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen)
  const id = useId()
  return (
    <div className="collapsible">
      <button className="collapsible__toggle" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
        <span>{summary}</span>
        <ChevronDown size={20} aria-hidden="true" className={open ? 'rot' : ''} />
      </button>
      <div id={id} hidden={!open} className="collapsible__body">
        {children}
      </div>
    </div>
  )
}
