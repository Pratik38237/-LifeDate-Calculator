import type { ReactNode } from 'react';
import { FormDateIllustration } from './FormDateIllustration';

interface FormPanelLayoutProps {
  children: ReactNode;
  caption?: string;
  id?: string;
  illustration?: 'dates' | 'compare';
}

export function FormPanelLayout({
  children,
  caption,
  id,
  illustration = 'dates',
}: FormPanelLayoutProps) {
  return (
    <section className="form-panel" id={id}>
      <div className="form-panel__layout">
        <aside className="form-panel__visual">
          {illustration === 'compare' ? (
            <CompareFormIllustration />
          ) : (
            <FormDateIllustration />
          )}
          {caption && <p className="form-panel__visual-caption">{caption}</p>}
        </aside>
        <div className="form-panel__fields">{children}</div>
      </div>
    </section>
  );
}

function CompareFormIllustration() {
  return (
    <svg
      className="form-panel__illustration"
      viewBox="0 0 200 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect className="form-panel__illustration-bg" x="8" y="12" width="184" height="216" rx="16" />

      <circle className="form-panel__illustration-person form-panel__illustration-person--1" cx="52" cy="68" r="26" />
      <circle className="form-panel__illustration-person form-panel__illustration-person--2" cx="100" cy="52" r="26" />
      <circle className="form-panel__illustration-person form-panel__illustration-person--3" cx="148" cy="68" r="26" />
      <text className="form-panel__illustration-person-label" x="52" y="73" textAnchor="middle">
        1
      </text>
      <text className="form-panel__illustration-person-label" x="100" y="57" textAnchor="middle">
        2
      </text>
      <text className="form-panel__illustration-person-label" x="148" y="73" textAnchor="middle">
        3
      </text>

      <path
        className="form-panel__illustration-path"
        d="M72 78 L88 88"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        className="form-panel__illustration-path"
        d="M128 78 L112 88"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      <rect className="form-panel__illustration-card" x="36" y="118" width="128" height="88" rx="12" />
      <rect className="form-panel__illustration-card-header" x="36" y="118" width="128" height="24" rx="12" />
      <rect className="form-panel__illustration-card-header" x="36" y="130" width="128" height="12" />

      <rect className="form-panel__illustration-bar form-panel__illustration-bar--1" x="52" y="156" width="24" height="36" rx="4" />
      <rect className="form-panel__illustration-bar form-panel__illustration-bar--2" x="88" y="168" width="24" height="24" rx="4" />
      <rect className="form-panel__illustration-bar form-panel__illustration-bar--3" x="124" y="148" width="24" height="44" rx="4" />

      <text className="form-panel__illustration-label" x="100" y="218" textAnchor="middle">
        AGE GAP
      </text>
    </svg>
  );
}
