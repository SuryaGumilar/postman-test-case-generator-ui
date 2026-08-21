import { useRef, useCallback } from 'react';

interface FileDropZoneProps {
  selectedFile: File | null;
  onFileChange: (file: File | null) => void;
}

/**
 * Drag-and-drop + click-to-browse zone for uploading an OpenAPI spec file.
 * Drag-over styling is handled via CSS class toggling on the element directly
 * (no extra useState required).
 */
export default function FileDropZone({ selectedFile, onFileChange }: FileDropZoneProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.currentTarget.classList.add('drag-over');
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.currentTarget.classList.remove('drag-over');
  };

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      e.currentTarget.classList.remove('drag-over');
      const file = e.dataTransfer.files[0];
      if (file) onFileChange(file);
    },
    [onFileChange],
  );

  return (
    <div
      className="drop-zone"
      onClick={() => fileInputRef.current?.click()}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      role="button"
      aria-label="Drop zone for OpenAPI file"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && fileInputRef.current?.click()}
    >
      <input
        ref={fileInputRef}
        id="file-input"
        type="file"
        accept=".json,.yaml,.yml"
        className="hidden"
        onChange={(e) => onFileChange(e.target.files?.[0] ?? null)}
        aria-label="OpenAPI spec file input"
      />

      {selectedFile ? (
        <div>
          <div className="text-2xl mb-2">📄</div>
          <div className="text-slate-600 font-medium text-sm">{selectedFile.name}</div>
          <div className="text-slate-600 text-xs mt-1">
            {(selectedFile.size / 1024).toFixed(1)} KB · Click to change
          </div>
        </div>
      ) : (
        <div>
          <div className="text-3xl mb-3">☁️</div>
          <div className="text-slate-600 font-medium text-sm mb-1">
            Drop your OpenAPI v3 spec here
          </div>
          <div className="text-slate-600 text-xs">
            or click to browse &nbsp;·&nbsp; .json, .yaml, .yml
          </div>
        </div>
      )}
    </div>
  );
}
