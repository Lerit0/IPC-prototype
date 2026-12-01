import AppHeader from './AppHeader.jsx'

// Standard screen: header, scrollable body (what read-aloud reads) and an optional sticky footer.
export default function Screen({ header, footer, children, bodyClassName = '' }) {
  return (
    <div className="screen">
      <AppHeader {...header} />
      <main className={`screen__body ${bodyClassName}`} data-read-root>
        {children}
      </main>
      {footer && <div className="screen__footer">{footer}</div>}
    </div>
  )
}
