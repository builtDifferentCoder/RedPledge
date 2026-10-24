export function LegalTodoBanner() {
  if (process.env.NODE_ENV === "production") {
    return null;
  }

  return (
    <aside
      aria-label="Legal Review Notice"
      data-testid="legal-todo-banner"
      className="border-ink bg-sun text-ink shadow-hard-sm mb-8 rounded-lg border-[2.5px] p-5"
    >
      <div className="text-maroon mb-1 flex items-center gap-2 font-mono text-xs font-bold tracking-wider uppercase">
        <span aria-hidden="true">⚠️</span>
        <span>TODO: Developer Notice</span>
        <span className="bg-maroon rounded px-2 py-0.5 text-white">
          Development Only
        </span>
      </div>
      <p className="font-body text-ink/90 text-sm leading-relaxed font-semibold">
        This document is an agency template placeholder. It must undergo formal
        legal review and customization by licensed legal counsel before
        commercial launch.
      </p>
    </aside>
  );
}
