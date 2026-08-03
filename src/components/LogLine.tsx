import type { StatusEvent } from '../types';
import { getLogStyle, stepLabel } from '../utils';

interface LogLineProps {
  event: StatusEvent;
  index: number;
}

export default function LogLine({ event, index }: LogLineProps) {
  const { icon, colorClass } = getLogStyle(event.event);
  const step = event.step ? stepLabel(event.step) : null;
  const time = new Date(event.timestamp).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  return (
    <div
      className="log-line"
      style={{ animationDelay: `${Math.min(index * 0.03, 0.3)}s` }}
    >
      <span className={`log-icon ${colorClass}`}>{icon}</span>
      <span className="text-slate-600 shrink-0">{time}</span>
      {step && (
        <span className="text-slate-600 shrink-0 text-xs">[{step}]</span>
      )}
      <span className={event.event === 'fatal_error' ? 'text-red-400' : 'text-slate-600'}>
        {event.detail ?? event.event}
      </span>
      {event.progress && (
        <span className="text-slate-600 ml-auto shrink-0 text-xs">
          {event.progress.current}/{event.progress.total}
        </span>
      )}
    </div>
  );
}
