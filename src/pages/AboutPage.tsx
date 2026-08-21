/* ──────────────────────────────────────────────
   AboutPage.tsx
   Two-topic page:
     A. System Limitations
     B. How to Use
   ────────────────────────────────────────────── */

// ── A. Limitations ──────────────────────────────

interface Limitation {
  icon: string;
  title: string;
  desc: string;
}

const LIMITATIONS: Limitation[] = [
  {
    icon: '🗂️',
    title: 'OpenAPI Version 3.x.x',
    desc: 'Only OpenAPI 3.x.x is supported. Swagger 2.0 / OpenAPI 2.x specs will be rejected.',
  },
  {
    icon: '📦',
    title: '150 Endpoint Count Cap',
    desc: 'Maximum 150 endpoints (path × method pairs) per spec. Specs with more than 150 endpoints are rejected with a suggestion to split the file.',
  },
  {
    icon: '🔗',
    title: 'No External $ref Support',
    desc: 'Only local #/… JSON-pointer $ref references are resolved. External file references (e.g. ./schemas/user.yaml) are not supported and will cause the endpoint to be skipped.',
  },
  {
    icon: '⏳',
    title: '1 Hour Job Result Retention',
    desc: 'Completed/failed jobs are deleted after 1 hour. After that, the download link expires and the job can no longer be retrieved.',
  },
  {
    icon: '🧪',
    title: 'AI Test Quality',
    desc: 'Generated test scripts are AI-produced — up to 3 retry attempts are made per endpoint on validation failure. Endpoints where all retries fail are skipped (not in the output collection).',
  },
];

function LimitationCard({ icon, title, desc }: Limitation) {
  return (
    <div
      className="glass-card"
      style={{ padding: '1.25rem 1.5rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}
    >
      {/* Icon badge */}
      <div
        style={{
          minWidth: '2.5rem',
          height: '2.5rem',
          borderRadius: '50%',
          background: 'rgba(239,68,68,0.08)',
          border: '1.5px solid rgba(239,68,68,0.28)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.1rem',
          flexShrink: 0,
        }}
      >
        {icon}
      </div>

      {/* Content */}
      <div>
        <div style={{ fontWeight: 600, fontSize: '0.95rem', color: '#475569', marginBottom: '0.3rem' }}>
          {title}
        </div>
        <p style={{ color: '#64748b', fontSize: '0.85rem', lineHeight: 1.6, margin: 0 }}>{desc}</p>
      </div>
    </div>
  );
}

// ── B. How to Use ────────────────────────────────

interface Step {
  step: number;
  icon: string;
  title: string;
  desc: string;
}

const STEPS: Step[] = [
  {
    step: 1,
    icon: '📁',
    title: 'Choose Your Input Method',
    desc: 'On the Home page, select either "Upload File" or "Provide URL" depending on how you have your OpenAPI specification available.',
  },
  {
    step: 2,
    icon: '📄',
    title: 'Provide Your OpenAPI v3.x.x Spec',
    desc: 'If uploading a file, drag & drop your .json, .yaml, or .yml file into the drop zone — or click it to browse. If using a URL, paste the public link to your OpenAPI spec (e.g. https://petstore3.swagger.io/api/v3/openapi.json).',
  },
  {
    step: 3,
    icon: '⚡',
    title: 'Click "Generate Test Cases"',
    desc: 'Hit the Generate Test Cases button. The app will submit your spec to the backend pipeline and immediately start processing it.',
  },
  {
    step: 4,
    icon: '🖥️',
    title: 'Monitor Progress',
    desc: 'A live terminal log will appear beneath the form. It streams real-time events from the generation pipeline so you can see exactly what is happening at each step.',
  },
  {
    step: 5,
    icon: '🎉',
    title: 'Download Your Files',
    desc: 'Once generation is complete, a download card appears. Click "Download ZIP Archive" to get a ZIP file containing your Postman Collection JSON and a matching Postman Environment JSON.',
  },
  {
    step: 6,
    icon: '🚀',
    title: 'Import into Postman',
    desc: 'Open Postman → click Import → select the Collection JSON and Environment JSON from the extracted ZIP. Review, edit, or complete them as needed, then your API tests is ready to run.',
  },
];

function StepCard({ step, icon, title, desc }: Step) {
  return (
    <div
      className="glass-card"
      style={{ padding: '1.25rem 1.5rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}
    >
      {/* Step number badge */}
      <div
        style={{
          minWidth: '2.5rem',
          height: '2.5rem',
          borderRadius: '50%',
          background: 'rgba(255,108,55,0.1)',
          border: '1.5px solid rgba(255,108,55,0.35)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 700,
          fontSize: '0.85rem',
          color: '#FF6C37',
          flexShrink: 0,
        }}
      >
        {step}
      </div>

      {/* Content */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.3rem' }}>
          <span style={{ fontSize: '1.1rem' }}>{icon}</span>
          <span style={{ fontWeight: 600, fontSize: '0.95rem', color: '#475569' }}>{title}</span>
        </div>
        <p style={{ color: '#64748b', fontSize: '0.85rem', lineHeight: 1.6, margin: 0 }}>{desc}</p>
      </div>
    </div>
  );
}

// ── Section heading helper ───────────────────────

function SectionHeading({ label }: { label: string }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        marginBottom: '1.25rem',
      }}
    >
      <span
        style={{
          fontSize: '1rem',
          fontWeight: 700,
          color: '#334155',
          letterSpacing: '0.02em',
        }}
      >
        {label}
      </span>
      <div style={{ flex: 1, height: '1px', background: 'rgba(148,163,184,0.35)' }} />
    </div>
  );
}

// ── Page ─────────────────────────────────────────

/** Static "About" page — no state required. */
export default function AboutPage() {
  return (
    <section className="w-full max-w-2xl animate-fade-in-up" aria-label="About">
      <header className="text-center mb-10">
        <h1 className="text-2xl md:text-3xl font-bold mb-3 leading-tight">
          <span className="text-slate-600">About</span>
        </h1>
      </header>

      {/* ── A. Limitations ── */}
      <div style={{ marginBottom: '2.5rem' }}>
        <SectionHeading label="Limitations of the System" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {LIMITATIONS.map((l) => (
            <LimitationCard key={l.title} {...l} />
          ))}
        </div>
      </div>

      {/* ── B. How to Use ── */}
      <div>
        <SectionHeading label="How to Use" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {STEPS.map((s) => (
            <StepCard key={s.step} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}
