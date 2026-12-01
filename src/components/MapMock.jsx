// Stylised offline map (no tiles needed during tests). `progress` moves the ambulance
// along the route from the hospital towards the user's home (0 = at hospital, 1 = arrived).
const route = [
  [40, 150], [95, 150], [95, 105], [180, 105], [180, 60], [270, 60], [300, 40],
]

function pointAt(progress) {
  const segments = route.slice(1).map((p, i) => [route[i], p, Math.hypot(p[0] - route[i][0], p[1] - route[i][1])])
  const total = segments.reduce((sum, s) => sum + s[2], 0)
  let left = (1 - progress) * total
  for (const [a, b, len] of segments) {
    if (left <= len) return [a[0] + ((b[0] - a[0]) * left) / len, a[1] + ((b[1] - a[1]) * left) / len]
    left -= len
  }
  return route[route.length - 1]
}

export default function MapMock({ label, ambulance = null }) {
  const amb = ambulance === null ? null : pointAt(ambulance)
  const path = route.map((p) => p.join(',')).join(' ')

  return (
    <svg className="map" viewBox="0 0 340 190" role="img" aria-label={label}>
      <rect width="340" height="190" fill="#e8eef0" />
      <g stroke="#fff" strokeWidth="9" strokeLinecap="round">
        <path d="M0 150 H340 M0 105 H340 M0 60 H340 M95 0 V190 M180 0 V190 M270 0 V190" />
      </g>
      <g stroke="#fff" strokeWidth="4">
        <path d="M0 25 H340 M0 128 H340 M45 0 V190 M135 0 V190 M225 0 V190 M315 0 V190" />
      </g>
      <rect x="196" y="118" width="54" height="40" rx="6" fill="#d3e7d9" />
      <polyline points={path} fill="none" stroke="var(--c-primary)" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
      {/* Home */}
      <circle cx="40" cy="150" r="11" fill="var(--c-ink)" />
      <path d="M34 151 L40 145 L46 151 V156 H34 Z" fill="#fff" />
      {/* Hospital */}
      <rect x="288" y="26" width="26" height="26" rx="7" fill="var(--c-urgent)" />
      <path d="M298 31 h6 v6 h6 v6 h-6 v6 h-6 v-6 h-6 v-6 h6 z" fill="#fff" transform="translate(0 -1) scale(1)" />
      {amb && (
        <g transform={`translate(${amb[0]} ${amb[1]})`}>
          <circle r="14" fill="#fff" stroke="var(--c-urgent)" strokeWidth="3" />
          <circle r="5" fill="var(--c-urgent)">
            <animate attributeName="opacity" values="1;0.3;1" dur="1.2s" repeatCount="indefinite" />
          </circle>
        </g>
      )}
    </svg>
  )
}
