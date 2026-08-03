// Types mirroring the backend's StatusEvent / EventType models
export type EventType =
  | 'step_started'
  | 'step_done'
  | 'endpoint_started'
  | 'endpoint_retrying'
  | 'endpoint_done'
  | 'endpoint_skipped'
  | 'fatal_error'
  | 'complete';

export type PipelineStep =
  | 'parse_file'
  | 'validate'
  | 'parse_spec'
  | 'sort'
  | 'environment'
  | 'llm_loop'
  | 'build_collection'
  | 'package';

export interface Progress {
  current: number;
  total: number;
}

export interface StatusEvent {
  event: EventType;
  step?: PipelineStep;
  detail?: string;
  progress?: Progress;
  download_url?: string;
  extra?: Record<string, unknown>;
  timestamp: string;
}

export type AppStatus = 'idle' | 'generating' | 'complete' | 'error';

export type InputMode = 'file' | 'url';
