import { useGenerator } from '../hooks/useGenerator';
import GeneratorForm from '../features/GeneratorForm';
import TerminalPanel from '../features/TerminalPanel';
import DownloadCard from '../components/DownloadCard';

/**
 * Home page — owns the generator workflow by consuming `useGenerator` and
 * distributing state/actions to child feature components.
 */
export default function HomePage() {
  const {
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
  } = useGenerator();

  const isGenerating = status === 'generating';
  const isComplete = status === 'complete';
  const isIdle = status === 'idle';
  const showTerminal = progressLogs.length > 0 || isGenerating;

  const canSubmit =
    isIdle &&
    (inputMode === 'file' ? !!selectedFile : urlValue.trim().length > 0);

  return (
    <>
      {/* Page header */}
      <header className="text-center mb-10 animate-fade-in-up">
        <h1 className="text-2xl md:text-3xl font-bold mb-3 leading-tight">
          <span className="text-slate-600">Postman Test Cases Generator</span>
        </h1>
        <p className="text-slate-600 text-base md:text-lg">
          Convert your OpenAPI v3 spec to Postman Collection containing tests script &amp;
          Postman Environment to test your API.
        </p>
      </header>

      {/* Generator form card */}
      <GeneratorForm
        inputMode={inputMode}
        onInputModeChange={setInputMode}
        status={status}
        selectedFile={selectedFile}
        onFileChange={setSelectedFile}
        urlValue={urlValue}
        onUrlChange={setUrlValue}
        errorMessage={errorMessage}
        canSubmit={canSubmit}
        onSubmit={handleSubmit}
        onReset={handleReset}
        progressLogs={progressLogs}
      />

      {/* Live terminal (shown once any log arrives or while generating) */}
      {showTerminal && (
        <TerminalPanel logs={progressLogs} isGenerating={isGenerating} jobId={jobId} />
      )}

      {/* Download card (shown after successful completion) */}
      {isComplete && jobId && (
        <DownloadCard onDownload={handleDownload} />
      )}
    </>
  );
}
