/**
 * Lagos Local wordmark: bold uppercase two-tone "LAGOS LOCAL", with an optional
 * "SOCIAL BUSINESS DIRECTORY" tagline underneath.
 * Site colours: LAGOS in ink, LOCAL in danfo yellow on an ink tag (reads on yellow and on white).
 */
export function Logo({ size = "sm", tagline = false }: { size?: "sm" | "lg"; tagline?: boolean }) {
  const big = size === "lg";
  return (
    <span className="inline-flex flex-col items-start leading-none" aria-label="Lagos Local">
      <span aria-hidden className={`font-display flex items-center font-extrabold uppercase tracking-[-0.02em] ${big ? "gap-2 text-4xl" : "gap-1 text-lg"}`}>
        <span className="text-ink">Lagos</span>
        <span className={`bg-ink text-yellow ${big ? "rounded-lg px-2 py-1" : "rounded-md px-1.5 py-[3px]"}`}>Local</span>
      </span>
      {tagline && (
        <span aria-hidden className={`font-sans font-bold uppercase text-ink/75 ${big ? "mt-2 text-[13px] tracking-[0.14em]" : "mt-1 text-[8px] tracking-[0.12em]"}`}>
          Social Business Directory
        </span>
      )}
    </span>
  );
}
