import type { SVGProps } from "react";

// Simple stroke icons from design/Mobile.dc.html. Decorative: pair with visible text or aria-label.
type P = SVGProps<SVGSVGElement>;
const base = (p: P): P => ({
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  ...p,
});

export const SearchIcon = (p: P) => (
  <svg {...base(p)}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
);
export const BellIcon = (p: P) => (
  <svg {...base(p)}><path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8" /><path d="M10 20a2 2 0 0 0 4 0" /></svg>
);
export const HomeIcon = (p: P) => (
  <svg {...base(p)}><path d="M3 11 12 4l9 7v9H3z" /></svg>
);
export const ReelsIcon = (p: P) => (
  <svg {...base(p)}><rect x="4" y="3" width="16" height="18" rx="3" /><path d="m10 9 5 3-5 3z" /></svg>
);
export const PlusIcon = (p: P) => (
  <svg {...base(p)}><path d="M12 5v14M5 12h14" /></svg>
);
export const StarIcon = (p: P) => (
  <svg {...base(p)}><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z" /></svg>
);
export const UserIcon = (p: P) => (
  <svg {...base(p)}><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></svg>
);
export const HeartIcon = (p: P) => (
  <svg {...base(p)}><path d="M12 20s-8-4.6-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.4 12 20 12 20z" /></svg>
);
export const CommentIcon = (p: P) => (
  <svg {...base(p)}><path d="M4 5h16v11H9l-5 4z" /></svg>
);
export const BookmarkIcon = (p: P) => (
  <svg {...base(p)}><path d="M6 3h12v18l-6-4-6 4z" /></svg>
);
export const WhatsAppIcon = (p: P) => (
  <svg {...base(p)}><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" /></svg>
);
