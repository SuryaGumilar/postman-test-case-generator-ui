interface UrlInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  canSubmit: boolean;
}

/** Text field for supplying a public OpenAPI spec URL. Triggers submit on Enter. */
export default function UrlInput({ value, onChange, onSubmit, canSubmit }: UrlInputProps) {
  return (
    <div className="space-y-3">
      <label
        htmlFor="url-input"
        className="block text-sm font-medium text-slate-600 mb-2"
      >
        OpenAPI Specification URL
      </label>
      <input
        id="url-input"
        type="url"
        className="input-field"
        placeholder="example: https://petstore3.swagger.io/api/v3/openapi.json"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && canSubmit) onSubmit();
        }}
        aria-label="OpenAPI spec URL"
      />
      <p className="text-xs text-slate-500">
        Must be a public URL ending in{' '}
        <code className="text-brand-400">.json</code>,{' '}
        <code className="text-brand-400">.yaml</code>, or{' '}
        <code className="text-brand-400">.yml</code>.
      </p>
    </div>
  );
}
