import type { StatusEvent } from '../types';

interface ProgressBarProps {
  logs: StatusEvent[];
}

/**
 * Reads the most recent progress-bearing event from the log array and renders
 * a thin animated fill bar + a "current/total endpoints" label.
 * Returns null when no progress data is present yet.
 */
export default function ProgressBar({ logs }: ProgressBarProps) {
  const latest = [...logs].reverse().find((l) => l.progress);
  if (!latest?.progress) return null;

  const { current, total } = latest.progress;
  const pct = Math.round((current / total) * 100);

  return (
    <div className="flex items-center gap-3 mt-3">
      <div className="progress-bar-track flex-1">
        <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
      </div>
      <span className="text-xs text-slate-600 shrink-0 font-mono">
        {current}/{total} endpoints
      </span>
    </div>
  );
}
