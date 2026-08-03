import type { AppStatus, InputMode, StatusEvent } from '../types';
import TabButton from '../components/TabButton';
import FileDropZone from '../components/FileDropZone';
import UrlInput from '../components/UrlInput';
import StatusBadge from '../components/StatusBadge';
import ErrorBox from '../components/ErrorBox';
import SubmitButton from '../components/SubmitButton';

interface GeneratorFormProps {
  inputMode: InputMode;
  onInputModeChange: (mode: InputMode) => void;
  status: AppStatus;
  selectedFile: File | null;
  onFileChange: (file: File | null) => void;
  urlValue: string;
  onUrlChange: (value: string) => void;
  errorMessage: string | null;
  canSubmit: boolean;
  onSubmit: () => void;
  onReset: () => void;
  // Needed to infer progressLogs for badge display
  progressLogs: StatusEvent[];
}

/**
 * The main generator card — tabs, input area, error display, and action buttons.
 * All business logic lives in the parent (HomePage); this component is purely presentational.
 */
export default function GeneratorForm({
  inputMode,
  onInputModeChange,
  status,
  selectedFile,
  onFileChange,
  urlValue,
  onUrlChange,
  errorMessage,
  canSubmit,
  onSubmit,
  onReset,
}: GeneratorFormProps) {
  const isError = status === 'error';

  return (
    <main
      id="main-card"
      className="glass-card w-full max-w-2xl p-6 md:p-8 animate-fade-in-up"
      style={{ animationDelay: '0.1s' }}
    >
      {/* Card header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-slate-600 font-semibold text-lg">Generate Collection</h2>
        <StatusBadge status={status} />
      </div>

      {/* Input mode tabs */}
      <div
        className="flex gap-2 bg-black/[0.04] p-1.5 rounded-xl mb-6"
        role="tablist"
        aria-label="Input method"
      >
        <TabButton
          id="tab-file"
          active={inputMode === 'file'}
          onClick={() => onInputModeChange('file')}
        >
          <span className="mr-1.5">📁</span>Upload File
        </TabButton>
        <TabButton
          id="tab-url"
          active={inputMode === 'url'}
          onClick={() => onInputModeChange('url')}
        >
          <span className="mr-1.5">🔗</span>Provide URL
        </TabButton>
      </div>

      {/* Active input panel */}
      {inputMode === 'file' ? (
        <FileDropZone selectedFile={selectedFile} onFileChange={onFileChange} />
      ) : (
        <UrlInput
          value={urlValue}
          onChange={onUrlChange}
          onSubmit={onSubmit}
          canSubmit={canSubmit}
        />
      )}

      {/* Error alert */}
      {isError && errorMessage && <ErrorBox message={errorMessage} />}

      {/* Action buttons */}
      <SubmitButton
        status={status}
        canSubmit={canSubmit}
        onSubmit={onSubmit}
        onReset={onReset}
      />
    </main>
  );
}
