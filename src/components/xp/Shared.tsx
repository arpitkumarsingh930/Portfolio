import { STATS } from '@/constants/portfolio';

export function Badge({ children }: { children: string }) {
  return (
    <span className="badge">
      <i />
      {children}
    </span>
  );
}

export function Headline() {
  return (
    <h1 className="h1">
      I build AI-powered web apps <em>that actually ship.</em>
    </h1>
  );
}

export const SUBLINE =
  'RAG chat over your documents, dashboards and MVPs — plus the backend that holds them up. Fixed-scope quotes, weekly demos, clean handover.';

export function Proof() {
  return (
    <div className="proof" aria-label="Highlights">
      {STATS.map((s) => (
        <div key={s.label}>
          <b>{s.value}</b>
          <span>{s.label}</span>
        </div>
      ))}
    </div>
  );
}
