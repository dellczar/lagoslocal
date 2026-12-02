// Small display helpers shared by UI components. No React here.

/** "2h", "3d", "just now" — relative to `now` (pass it in so callers control the clock). */
export function timeAgo(iso: string, now: number): string {
  const mins = Math.max(0, Math.round((now - new Date(iso).getTime()) / 60_000));
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours}h`;
  const days = Math.round(hours / 24);
  if (days < 7) return `${days}d`;
  return new Date(iso).toLocaleDateString("en-NG", { day: "numeric", month: "short" });
}

/** "Mama Suya Spot" → "MS" */
export function initials(name: string): string {
  return name
    .replace(/&/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
}

// Placeholder colours from the mockups, until businesses upload logos and photos.
const PALETTE = ["#B4471B", "#2F5D8A", "#8A3B6B", "#5B6B2E", "#6B4FA0", "#3F4F5E", "#6A4220", "#2E3A4E"];

/** Stable colour for a business (same slug → same colour). */
export function brandColor(slug: string): string {
  let h = 0;
  for (const c of slug) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return PALETTE[h % PALETTE.length]!;
}

/** https://wa.me link that opens a chat with a prefilled message. */
export function whatsappLink(number: string, text?: string): string {
  const digits = number.replace(/\D/g, "");
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}
