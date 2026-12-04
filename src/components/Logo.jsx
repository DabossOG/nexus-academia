// Nexus Academia logo: an "N" made of connected points, plus the name.
export default function Logo() {
  return (
    <a className="logo" href="#top" aria-label="Nexus Academia, back to top">
      <svg className="logo-mark" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <rect width="32" height="32" rx="8" fill="currentColor" />
        <path
          d="M9 23V9l14 14V9"
          fill="none"
          stroke="#fff"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="23" cy="9" r="2.6" fill="#E8A33D" />
      </svg>
      <span>Nexus Academia</span>
    </a>
  )
}
