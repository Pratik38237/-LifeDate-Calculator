import type { ReactNode } from 'react';

interface IconTooltipButtonProps {
  label: string;
  onClick: () => void;
  children: ReactNode;
}

export function IconTooltipButton({ label, onClick, children }: IconTooltipButtonProps) {
  return (
    <button
      type="button"
      className="icon-btn"
      onClick={onClick}
      aria-label={label}
      data-tooltip={label}
    >
      {children}
    </button>
  );
}
