import type { AppStatus } from '../types';

interface StatusBadgeProps {
  status: AppStatus;
}

/**
 * Small pill badge in the card header that reflects the current job status.
 * Renders nothing when status is 'idle'.
 */
export default function StatusBadge({ status }: StatusBadgeProps) {
  if (status === 'idle') return null;

  if (status === 'generating') {
    return (
      <span className="badge badge-generating">
        <span
          className="w-1.5 h-1.5 rounded-full bg-brand-400"
          style={{ animation: 'pulse-dot 1.2s ease-in-out infinite' }}
        />
        Generating…
      </span>
    );
  }

  if (status === 'complete') {
    return (
      <span className="badge badge-complete">
        <span>✓</span>
        Complete
      </span>
    );
  }

  // error
  return (
    <span className="badge badge-error">
      <span>✕</span>
      Error
    </span>
  );
}
