import type { ReactNode } from "react";

/** A question somebody has before installing, and the answer, as one heading. */
export function Ask({ id, q, a, children }: { id: string; q: string; a: string; children?: ReactNode }) {
  return (
    <header className="ask">
      <h2 id={id}>
        <span className="q">{q}</span> <span>{a}</span>
      </h2>
      {children && <p className="lead">{children}</p>}
    </header>
  );
}

/** The art is 716 x 948 and always cut above the feet by whatever is in front of
    it: between the feet it has a white shadow that shows on a dark page. */
export function Butler({ alt = "", first = false }: { alt?: string; first?: boolean }) {
  return (
    <img
      className="butler"
      src="/images/butler.webp"
      width="716"
      height="948"
      alt={alt}
      loading={first ? "eager" : "lazy"}
      fetchPriority={first ? "high" : undefined}
      decoding="async"
    />
  );
}

/** One choice out of a few. Radio inputs, so the arrow keys work without any code. */
export function Segmented<Id extends string>({ name, legend, options, value, onChange }: {
  name: string;
  legend: string;
  options: { id: Id; label: string }[];
  value: Id;
  onChange: (id: Id) => void;
}) {
  return (
    <fieldset className="segmented">
      <legend className="sr-only">{legend}</legend>
      {options.map((o) => (
        <label key={o.id}>
          <input type="radio" name={name} value={o.id} checked={value === o.id} onChange={() => onChange(o.id)} />
          <span>{o.label}</span>
        </label>
      ))}
    </fieldset>
  );
}

/** A command and what it printed, both from captures.ts. A line may break before
    a flag, and not after its dashes. */
export function Output({ command, output }: { command: string; output: string }) {
  const words = command.split(/(--\S+)/).map((w, i) => (i % 2 ? <span key={i} className="flag">{w}</span> : w));
  return (
    <pre className="term output"><i aria-hidden="true">$ </i><b>{words}</b>{"\n"}{output}</pre>
  );
}

export function Check() {
  return (
    <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4.5 10.5l3.6 3.6 7.4-8" />
    </svg>
  );
}
