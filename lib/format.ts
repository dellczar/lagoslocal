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

// ---- Lagos time, events, opening hours -----------------------------------------

const LAGOS_TZ = "Africa/Lagos";

/** "Fri" / "6" / "Dec" / "7pm" for an event card, in Lagos time. */
export function eventDate(iso: string) {
  const d = new Date(iso);
  const part = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-GB", { timeZone: LAGOS_TZ, ...o }).format(d);
  const time = new Intl.DateTimeFormat("en-US", { timeZone: LAGOS_TZ, hour: "numeric", minute: "2-digit" })
    .format(d)
    .replace(":00", "")
    .replace(" ", "")
    .toLowerCase();
  return { weekday: part({ weekday: "short" }), day: part({ day: "numeric" }), month: part({ month: "short" }), time };
}

/** "03:00" → "3am", "12:30" → "12:30pm" */
export function clockLabel(hhmm: string): string {
  const [h, m] = hhmm.split(":").map(Number) as [number, number];
  const suffix = h < 12 ? "am" : "pm";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return m ? `${h12}:${String(m).padStart(2, "0")}${suffix}` : `${h12}${suffix}`;
}

/** Whether a business is open at `now`, in Lagos time. Handles closing after midnight. */
export function isOpenAt(hours: { open: string; close: string } | null, now: number): boolean {
  if (!hours) return false;
  const [hh, mm] = new Intl.DateTimeFormat("en-GB", { timeZone: LAGOS_TZ, hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
    .format(new Date(now))
    .split(":")
    .map(Number) as [number, number];
  const mins = (s: string) => {
    const [h, m] = s.split(":").map(Number) as [number, number];
    return h * 60 + m;
  };
  const t = hh * 60 + mm;
  const open = mins(hours.open);
  const close = mins(hours.close);
  return close > open ? t >= open && t < close : t >= open || t < close;
}

/** 1–4 → "₦", "₦₦", ... */
export function priceLabel(level: number | null): string {
  return level ? "₦".repeat(level) : "";
}
