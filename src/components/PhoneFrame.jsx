import { BatteryFull, Signal, Wifi } from 'lucide-react'

// iPhone-sized frame on desktop; on a real phone the CSS drops the frame and status bar.
export default function PhoneFrame({ children }) {
  return (
    <div className="stage">
      <div className="device">
        <div className="statusbar" aria-hidden="true">
          <span>9:41</span>
          <span className="statusbar__icons">
            <Signal size={16} strokeWidth={2.5} />
            <Wifi size={16} strokeWidth={2.5} />
            <BatteryFull size={20} strokeWidth={2} />
          </span>
        </div>
        {children}
      </div>
      <p className="stage__caption">Triagem+ · Protótipo de alta fidelidade · IPC 2026/27</p>
    </div>
  )
}
