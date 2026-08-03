import type { ReactNode } from 'react';

interface TabButtonProps {
  id: string;
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}

export default function TabButton({ id, active, onClick, children }: TabButtonProps) {
  return (
    <button
      id={id}
      className={`tab-btn ${active ? 'active' : ''}`}
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  );
}
