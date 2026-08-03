interface ErrorBoxProps {
  message: string;
}

/** Red alert box displayed when a submission or SSE error occurs. */
export default function ErrorBox({ message }: ErrorBoxProps) {
  return (
    <div className="error-box mt-5 animate-fade-in-up">
      <div className="flex items-start gap-3">
        <span className="text-red-600 text-lg shrink-0">⚠</span>
        <div>
          <p className="text-red-600 font-semibold text-sm mb-0.5">Error</p>
          <p className="text-red-600 text-sm leading-relaxed">{message}</p>
        </div>
      </div>
    </div>
  );
}
