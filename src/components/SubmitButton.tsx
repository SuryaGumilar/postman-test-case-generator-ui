import type { AppStatus } from '../types';

interface SubmitButtonProps {
  status: AppStatus;
  canSubmit: boolean;
  onSubmit: () => void;
  onReset: () => void;
}

/**
 * Renders the primary action button (Generate / Try Again / Generating…) and
 * the secondary Reset button as a single cohesive control group.
 */
export default function SubmitButton({
  status,
  canSubmit,
  onSubmit,
  onReset,
}: SubmitButtonProps) {
  const isIdle = status === 'idle';
  const isGenerating = status === 'generating';
  const isError = status === 'error';
  const isComplete = status === 'complete';

  const primaryLabel = isGenerating
    ? null
    : isError
      ? 'Try Again'
      : 'Generate Test Cases';

  return (
    <div className="flex gap-3 mt-6">
      {/* Active submit button — shown when idle or errored */}
      {(isIdle || isError) && (
        <button
          id="submit-btn"
          className="btn-primary flex-1"
          onClick={onSubmit}
          disabled={!canSubmit && isIdle}
        >
          {isGenerating ? (
            <>
              <span className="spinner" />
              Generating…
            </>
          ) : (
            <>
              <span>⚡</span>
              {primaryLabel}
            </>
          )}
        </button>
      )}

      {/* Disabled ghost button — shown while generating or after completion */}
      {(isGenerating || isComplete) && !isError && (
        <button id="submit-btn-disabled" className="btn-primary flex-1" disabled>
          {isGenerating ? (
            <>
              <span className="spinner" />
              Generating…
            </>
          ) : (
            <>
              <span>⚡</span>
              Generate Test Cases
            </>
          )}
        </button>
      )}

      {/* Reset — visible any time we've left idle */}
      {!isIdle && (
        <button id="reset-btn" className="btn-reset" onClick={onReset} title="Start over">
          ↺ Reset
        </button>
      )}
    </div>
  );
}
