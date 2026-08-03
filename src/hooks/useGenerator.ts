import { useState, useCallback } from 'react';
import type { AppStatus, InputMode, StatusEvent } from '../types';
import { useSSE } from './useSSE';

export interface GeneratorState {
  inputMode: InputMode;
  status: AppStatus;
  jobId: string | null;
  progressLogs: StatusEvent[];
  errorMessage: string | null;
  selectedFile: File | null;
  urlValue: string;
}

export interface GeneratorActions {
  setInputMode: (mode: InputMode) => void;
  setSelectedFile: (file: File | null) => void;
  setUrlValue: (value: string) => void;
  handleSubmit: () => Promise<void>;
  handleDownload: () => void;
  handleReset: () => void;
}

/**
 * Encapsulates all state and side-effects for the generation workflow:
 *
 * - Form state (input mode, file, URL)
 * - Job lifecycle (jobId, status, progressLogs, errorMessage)
 * - API submission — file multipart/form-data and URL JSON
 * - SSE streaming via `useSSE`
 * - Download redirect
 * - Full reset
 */
export function useGenerator(): GeneratorState & GeneratorActions {
  const [inputMode, setInputMode] = useState<InputMode>('file');
  const [status, setStatus] = useState<AppStatus>('idle');
  const [jobId, setJobId] = useState<string | null>(null);
  const [progressLogs, setProgressLogs] = useState<StatusEvent[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [urlValue, setUrlValue] = useState('');

  // ── SSE callbacks ───────────────────────────────────────────────
  const handleEvent = useCallback((event: StatusEvent) => {
    setProgressLogs((prev) => [...prev, event]);
  }, []);

  const handleComplete = useCallback(() => {
    setStatus('complete');
  }, []);

  const handleFatalError = useCallback((detail: string) => {
    setStatus('error');
    setErrorMessage(detail);
  }, []);

  const handleConnectionError = useCallback(() => {
    setStatus((prev) => {
      if (prev === 'generating') {
        setErrorMessage('Lost connection to the server. Please try again.');
        return 'error';
      }
      return prev;
    });
  }, []);

  useSSE({
    jobId,
    onEvent: handleEvent,
    onComplete: handleComplete,
    onFatalError: handleFatalError,
    onConnectionError: handleConnectionError,
  });

  // ── Submission ──────────────────────────────────────────────────
  const handleSubmit = useCallback(async () => {
    setErrorMessage(null);
    setProgressLogs([]);
    setStatus('generating');
    setJobId(null);

    try {
      let response: Response;

      if (inputMode === 'file') {
        if (!selectedFile) {
          setErrorMessage('Please select an OpenAPI file first.');
          setStatus('error');
          return;
        }
        const form = new FormData();
        form.append('file', selectedFile);
        response = await fetch('/api/v1/generate-tests', {
          method: 'POST',
          body: form,
        });
      } else {
        if (!urlValue.trim()) {
          setErrorMessage('Please enter a URL.');
          setStatus('error');
          return;
        }
        response = await fetch('/api/v1/generate-tests/from-url', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ url: urlValue.trim() }),
        });
      }

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        const detail =
          (errData as { detail?: unknown })?.detail ??
          `Server responded with ${response.status} ${response.statusText}`;
        setErrorMessage(typeof detail === 'string' ? detail : JSON.stringify(detail));
        setStatus('error');
        return;
      }

      const { job_id } = (await response.json()) as { job_id: string };
      setJobId(job_id);
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Network error. Is the server running?',
      );
      setStatus('error');
    }
  }, [inputMode, selectedFile, urlValue]);

  // ── Download ────────────────────────────────────────────────────
  const handleDownload = useCallback(() => {
    if (!jobId) return;
    window.location.href = `/api/v1/generate-tests/${jobId}/download`;
  }, [jobId]);

  // ── Reset ───────────────────────────────────────────────────────
  const handleReset = useCallback(() => {
    setStatus('idle');
    setJobId(null);
    setProgressLogs([]);
    setErrorMessage(null);
    setSelectedFile(null);
    setUrlValue('');
  }, []);

  return {
    inputMode,
    status,
    jobId,
    progressLogs,
    errorMessage,
    selectedFile,
    urlValue,
    setInputMode,
    setSelectedFile,
    setUrlValue,
    handleSubmit,
    handleDownload,
    handleReset,
  };
}
