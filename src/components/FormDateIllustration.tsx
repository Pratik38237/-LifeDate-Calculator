export function FormDateIllustration() {
  return (
    <svg
      className="form-panel__illustration"
      viewBox="0 0 200 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect className="form-panel__illustration-bg" x="8" y="12" width="184" height="216" rx="16" />
      <rect className="form-panel__illustration-card" x="24" y="32" width="72" height="80" rx="10" />
      <rect className="form-panel__illustration-card-header" x="24" y="32" width="72" height="22" rx="10" />
      <rect className="form-panel__illustration-card-header" x="24" y="44" width="72" height="10" />
      <circle className="form-panel__illustration-dot" cx="40" cy="72" r="5" />
      <circle className="form-panel__illustration-dot" cx="60" cy="72" r="5" />
      <circle className="form-panel__illustration-dot" cx="80" cy="72" r="5" />
      <circle className="form-panel__illustration-dot" cx="40" cy="92" r="5" />
      <circle className="form-panel__illustration-dot form-panel__illustration-dot--active" cx="60" cy="92" r="7" />
      <circle className="form-panel__illustration-dot" cx="80" cy="92" r="5" />

      <rect className="form-panel__illustration-card" x="104" y="128" width="72" height="80" rx="10" />
      <rect className="form-panel__illustration-card-header form-panel__illustration-card-header--green" x="104" y="128" width="72" height="22" rx="10" />
      <rect className="form-panel__illustration-card-header form-panel__illustration-card-header--green" x="104" y="140" width="72" height="10" />
      <circle className="form-panel__illustration-dot" cx="120" cy="168" r="5" />
      <circle className="form-panel__illustration-dot" cx="140" cy="168" r="5" />
      <circle className="form-panel__illustration-dot form-panel__illustration-dot--active" cx="160" cy="168" r="7" />
      <circle className="form-panel__illustration-dot" cx="120" cy="188" r="5" />
      <circle className="form-panel__illustration-dot" cx="140" cy="188" r="5" />
      <circle className="form-panel__illustration-dot" cx="160" cy="188" r="5" />

      <path
        className="form-panel__illustration-path"
        d="M96 88 C112 96 112 112 128 120"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <polygon className="form-panel__illustration-path" points="128,120 122,114 122,126" />

      <circle className="form-panel__illustration-orbit" cx="100" cy="120" r="28" strokeWidth="2" strokeDasharray="5 4" />
      <text className="form-panel__illustration-label" x="100" y="125" textAnchor="middle">
        Y M D
      </text>
    </svg>
  );
}
