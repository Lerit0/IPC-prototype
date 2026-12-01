// Brand mark: rounded teal tile with a soft plus. Deliberately not a red cross (protected emblem).
export default function Logo({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="var(--c-primary)" />
      <rect x="13" y="7" width="6" height="18" rx="3" fill="#fff" />
      <rect x="7" y="13" width="18" height="6" rx="3" fill="#fff" />
      <circle cx="24.5" cy="7.5" r="3" fill="#7fd1d9" />
    </svg>
  )
}
