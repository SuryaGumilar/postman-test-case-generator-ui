import { useEffect } from 'react';
import type { StatusEvent } from '../types';

interface UseSSEOptions {
  jobId: string | null;
  onEvent: (event: StatusEvent) => void;
  onComplete: () => void;
  onFatalError: (detail: string) => void;
  onConnectionError: () => void;
}

/**
 * Opens a native `EventSource` connection to `/api/v1/generate-tests/{jobId}/status`
 * whenever `jobId` is non-null.
 *
 * - Each successfully parsed SSE frame is forwarded to `onEvent`.
 * - Terminal states (`complete`, `fatal_error`) close the connection and call
 *   the appropriate callback.
 * - Network-level errors call `onConnectionError`.
 * - The connection is always closed when the effect cleans up (unmount or
 *   `jobId` change).
 */
export function useSSE({
  jobId,
  onEvent,
  onComplete,
  onFatalError,
  onConnectionError,
}: UseSSEOptions): void {
  useEffect(() => {
    if (!jobId) return;

    const es = new EventSource(`/api/v1/generate-tests/${jobId}/status`);

    es.onmessage = (ev) => {
      try {
        const data: StatusEvent = JSON.parse(ev.data as string);
        onEvent(data);

        if (data.event === 'complete') {
          es.close();
          onComplete();
        } else if (data.event === 'fatal_error') {
          es.close();
          onFatalError(data.detail ?? 'An unknown fatal error occurred.');
        }
      } catch {
        // Silently ignore malformed SSE frames
      }
    };

    es.onerror = () => {
      onConnectionError();
      es.close();
    };

    return () => {
      es.close();
    };
  }, [jobId, onEvent, onComplete, onFatalError, onConnectionError]);
}
