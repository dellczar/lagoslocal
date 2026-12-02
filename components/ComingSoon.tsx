/** Placeholder body for tabs that are built in later phases. */
export function ComingSoon({ title, phase, children }: { title: string; phase: number; children?: React.ReactNode }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-2 px-8 py-16 text-center">
      <h1 className="font-display text-2xl font-bold">{title}</h1>
      <p className="text-sm text-muted">{children ?? "This screen is on its way."}</p>
      <p className="mt-2 rounded-full bg-yellow px-3 py-1 text-xs font-bold">Phase {phase}</p>
    </div>
  );
}
