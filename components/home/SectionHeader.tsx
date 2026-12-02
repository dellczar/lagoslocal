import Link from "next/link";

export function SectionHeader({
  title,
  href,
  dark = false,
  id,
}: {
  title: string;
  href?: string;
  dark?: boolean;
  id?: string;
}) {
  return (
    <div className="flex items-baseline justify-between px-4 pb-2.5">
      <h2 id={id} className={`font-display text-[20px] font-bold tracking-[-0.01em] ${dark ? "text-yellow" : "text-ink"}`}>
        {title}
      </h2>
      {href && (
        <Link href={href} className={`flex min-h-11 items-center text-[13px] font-semibold ${dark ? "text-white" : "text-muted"}`}>
          See all
        </Link>
      )}
    </div>
  );
}
