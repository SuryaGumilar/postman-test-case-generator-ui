interface DownloadCardProps {
  jobId: string;
  onDownload: () => void;
}

/**
 * Success card shown when the generation pipeline completes.
 * Displays a celebration message and a prominent download button.
 */
export default function DownloadCard({ jobId, onDownload }: DownloadCardProps) {
  return (
    <section
      id="download-section"
      className="glass-card w-full max-w-2xl mt-5 p-6 md:p-8 animate-fade-in-up"
      style={{ animationDelay: '0.1s' }}
      aria-label="Download result"
    >
      <div className="text-center mb-6">
        <div className="text-5xl mb-3">🎉</div>
        <h2 className="text-slate-600 font-bold text-xl mb-2">
          Your collection is ready!
        </h2>
        <p className="text-slate-600 text-sm">
          Download the ZIP archive containing your Postman Collection +
          Environment JSON files.
        </p>
      </div>

      <button
        id="download-btn"
        className="btn-download"
        onClick={onDownload}
        aria-label="Download ZIP archive"
      >
        <span className="text-lg">⬇</span>
        Download ZIP Archive
      </button>

      <p className="text-center text-slate-600 text-xs mt-4">
        Job ID: <code className="text-slate-500 font-mono">{jobId}</code>
      </p>
    </section>
  );
}
