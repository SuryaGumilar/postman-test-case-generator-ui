import type { EventType, PipelineStep } from './types';

/** Maps a backend EventType to a terminal glyph + colour class */
export function getLogStyle(event: EventType): {
  icon: string;
  colorClass: string;
} {
  switch (event) {
    case 'step_started':
      return { icon: '⟳', colorClass: 'text-blue-400' };
    case 'step_done':
      return { icon: '✓', colorClass: 'text-emerald-400' };
    case 'endpoint_started':
      return { icon: '▶', colorClass: 'text-violet-400' };
    case 'endpoint_retrying':
      return { icon: '↺', colorClass: 'text-amber-400' };
    case 'endpoint_done':
      return { icon: '✓', colorClass: 'text-emerald-400' };
    case 'endpoint_skipped':
      return { icon: '⊘', colorClass: 'text-amber-500' };
    case 'fatal_error':
      return { icon: '✕', colorClass: 'text-red-400' };
    case 'complete':
      return { icon: '★', colorClass: 'text-brand-400' };
    default:
      return { icon: '·', colorClass: 'text-slate-400' };
  }
}

/** Human-readable label for a pipeline step */
export function stepLabel(step?: PipelineStep): string {
  const map: Record<PipelineStep, string> = {
    parse_file: 'Parse File',
    validate: 'Validate',
    parse_spec: 'Parse Spec',
    sort: 'Sort Endpoints',
    environment: 'Build Environment',
    llm_loop: 'LLM Loop',
    build_collection: 'Build Collection',
    package: 'Package ZIP',
  };
  return step ? (map[step] ?? step) : '';
}
