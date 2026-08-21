import { useRef, useEffect } from 'react';
import type { StatusEvent } from '../types';
import LogLine from '../components/LogLine';
import ProgressBar from '../components/ProgressBar';

interface TerminalPanelProps {
  logs: StatusEvent[];
  isGenerating: boolean;
  jobId?: string | null;
}

/**
 * Mac-style terminal window that streams real-time pipeline events.
 * Auto-scrolls to the bottom as new log lines arrive.
 */
export default function TerminalPanel({ logs, isGenerating, jobId }: TerminalPanelProps) {
  const terminalRef = useRef<HTMLDivElement>(null);

  // Keep the log tail always visible
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <section
      className="glass-card w-full max-w-2xl mt-5 p-0 overflow-hidden animate-fade-in-up"
      style={{ animationDelay: '0.05s' }}
      aria-label="Generation progress terminal"
      aria-live="polite"
      aria-atomic="false"
    >
      {/* Chrome bar */}
      <div className="terminal-header px-5 pt-4">
        <span className="dot dot-red" />
        <span className="dot dot-amber" />
        <span className="dot dot-green" />
        <span className="text-xs text-slate-600 ml-2 font-mono">log</span>
        {jobId && (
          <span className="text-xs text-slate-500 font-mono ml-2">
            · Job ID: <code className="text-slate-400">{jobId}</code>
          </span>
        )}
        {isGenerating && (
          <span className="ml-auto flex items-center gap-1.5 text-xs text-brand-400">
            <span className="spinner" style={{ width: 12, height: 12, borderWidth: 2 }} />
            Live
          </span>
        )}
      </div>

      {/* LLM-loop progress bar */}
      {isGenerating && (
        <div className="px-5 pb-3">
          <ProgressBar logs={logs} />
        </div>
      )}

      {/* Scrollable log body */}
      <div
        ref={terminalRef}
        className="terminal"
        style={{
          borderRadius: 0,
          border: 'none',
          borderTop: '1px solid rgba(255,255,255,0.05)',
        }}
      >
        {logs.length === 0 && isGenerating && (
          <div className="log-line">
            <span className="log-icon text-brand-400">⟳</span>
            <span className="text-slate-600">Connecting to pipeline…</span>
          </div>
        )}
        {logs.map((log, i) => (
          <LogLine key={`${log.timestamp}-${i}`} event={log} index={i} />
        ))}
      </div>
    </section>
  );
}
