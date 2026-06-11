import type { SectionId } from '../config/sections';

interface SectionHeroArtProps {
  id: SectionId;
}

export function SectionHeroArt({ id }: SectionHeroArtProps) {
  switch (id) {
    case 'single':
      return (
        <svg viewBox="0 0 120 100" fill="none" aria-hidden="true">
          <rect x="18" y="14" width="52" height="58" rx="8" className="section-hero__art-bg" />
          <rect x="18" y="14" width="52" height="16" rx="8" className="section-hero__art-accent" />
          <rect x="18" y="24" width="52" height="6" className="section-hero__art-accent" />
          <circle cx="30" cy="42" r="4" className="section-hero__art-dot" />
          <circle cx="44" cy="42" r="4" className="section-hero__art-dot" />
          <circle cx="58" cy="42" r="5" className="section-hero__art-dot section-hero__art-dot--active" />
          <circle cx="30" cy="56" r="4" className="section-hero__art-dot" />
          <circle cx="44" cy="56" r="4" className="section-hero__art-dot" />
          <circle cx="58" cy="56" r="4" className="section-hero__art-dot" />
          <rect x="62" y="52" width="40" height="34" rx="8" className="section-hero__art-card" />
          <text x="82" y="74" textAnchor="middle" className="section-hero__art-label">
            Y M D
          </text>
        </svg>
      );
    case 'compare':
      return (
        <svg viewBox="0 0 120 100" fill="none" aria-hidden="true">
          <circle cx="34" cy="36" r="16" className="section-hero__art-person section-hero__art-person--1" />
          <circle cx="60" cy="28" r="16" className="section-hero__art-person section-hero__art-person--2" />
          <circle cx="86" cy="36" r="16" className="section-hero__art-person section-hero__art-person--3" />
          <rect x="24" y="58" width="16" height="28" rx="4" className="section-hero__art-bar section-hero__art-bar--1" />
          <rect x="52" y="66" width="16" height="20" rx="4" className="section-hero__art-bar section-hero__art-bar--2" />
          <rect x="80" y="54" width="16" height="32" rx="4" className="section-hero__art-bar section-hero__art-bar--3" />
        </svg>
      );
    case 'anniversary':
      return (
        <svg viewBox="0 0 120 100" fill="none" aria-hidden="true">
          <path
            d="M60 78 C40 58 28 46 28 34 C28 26 34 20 42 20 C48 20 54 24 60 32 C66 24 72 20 78 20 C86 20 92 26 92 34 C92 46 80 58 60 78Z"
            className="section-hero__art-heart"
          />
          <circle cx="60" cy="34" r="22" className="section-hero__art-ring" strokeWidth="3" />
          <circle cx="60" cy="34" r="14" className="section-hero__art-ring-inner" strokeWidth="2" />
        </svg>
      );
    case 'pregnancy':
      return (
        <svg viewBox="0 0 120 100" fill="none" aria-hidden="true">
          <circle cx="60" cy="52" r="28" className="section-hero__art-bump" />
          <circle cx="60" cy="30" r="12" className="section-hero__art-head" />
          <path d="M36 52 Q60 78 84 52" className="section-hero__art-curve" strokeWidth="2.5" />
          <text x="60" y="58" textAnchor="middle" className="section-hero__art-label">
            40w
          </text>
        </svg>
      );
    case 'school':
      return (
        <svg viewBox="0 0 120 100" fill="none" aria-hidden="true">
          <polygon points="60,18 98,38 22,38" className="section-hero__art-cap" />
          <rect x="34" y="38" width="52" height="8" rx="2" className="section-hero__art-cap-band" />
          <rect x="44" y="46" width="32" height="36" rx="6" className="section-hero__art-book" />
          <line x1="60" y1="52" x2="60" y2="76" className="section-hero__art-spine" strokeWidth="2" />
          <circle cx="88" cy="24" r="10" className="section-hero__art-tassel" />
        </svg>
      );
    case 'embed':
      return (
        <svg viewBox="0 0 120 100" fill="none" aria-hidden="true">
          <rect x="16" y="22" width="88" height="56" rx="8" className="section-hero__art-frame" strokeWidth="2" />
          <rect x="24" y="32" width="40" height="6" rx="3" className="section-hero__art-code" />
          <rect x="24" y="44" width="56" height="6" rx="3" className="section-hero__art-code" />
          <rect x="24" y="56" width="48" height="6" rx="3" className="section-hero__art-code section-hero__art-code--accent" />
          <path d="M78 68 L88 74 L78 80 Z" className="section-hero__art-play" />
        </svg>
      );
  }
}
