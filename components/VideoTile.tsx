"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Media = { url: string; kind: "image" | "video"; poster?: string | null } | null | undefined;

/** True when autoplay is OK: not on cellular, no data saver, no reduced-motion request (CLAUDE.md 10, 12). */
function canAutoplay(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const conn = (navigator as Navigator & { connection?: { type?: string; saveData?: boolean; effectiveType?: string } }).connection;
  if (!conn) return true; // Safari: no Network Information API; videos are muted and short
  if (conn.saveData || conn.type === "cellular") return false;
  return !["slow-2g", "2g"].includes(conn.effectiveType ?? "");
}

/**
 * A media tile that plays muted, looping video while on screen (Wi-Fi only),
 * shows an image, or falls back to moving placeholder art in the brand colour.
 * `children` are overlaid at the bottom over a dark fade.
 */
export function VideoTile({
  media,
  color,
  className = "",
  label,
  showPlay = true,
  children,
}: {
  media?: Media;
  color: string;
  className?: string;
  label?: string;
  showPlay?: boolean;
  children?: ReactNode;
}) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const isVideo = media?.kind === "video";

  useEffect(() => {
    if (!isVideo || !box.current || !canAutoplay()) return;
    const el = video.current!;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry!.isIntersecting && entry!.intersectionRatio > 0.6) el.play().then(() => setPlaying(true)).catch(() => {});
        else {
          el.pause();
          setPlaying(false);
        }
      },
      { threshold: [0, 0.6, 1] },
    );
    io.observe(box.current);
    return () => io.disconnect();
  }, [isVideo]);

  return (
    <div ref={box} className={`relative overflow-hidden ${className}`} style={{ ["--c" as string]: color }}>
      {media?.kind === "image" ? (
        // eslint-disable-next-line @next/next/no-img-element -- Supabase Storage images get next/image in Phase 3
        <img src={media.url} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
      ) : (
        // Moving art shows until a video is actually playing (or always, on mobile data)
        <div aria-hidden className="motion-art absolute inset-0" />
      )}
      {isVideo && (
        <video
          ref={video}
          src={media!.url}
          poster={media!.poster ?? undefined}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden
          className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${playing ? "opacity-100" : "opacity-0"}`}
        />
      )}

      {label && (
        <span className="absolute left-2.5 top-2.5 z-10 rounded bg-yellow px-2 py-[3px] text-[11px] font-extrabold tracking-[0.04em] text-ink">
          {label}
        </span>
      )}
      {showPlay && !playing && (
        <span aria-hidden className="absolute right-2.5 top-2.5 z-10 flex size-8 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
        </span>
      )}

      {children && (
        <div className="tile-fade absolute inset-x-0 bottom-0 z-10 flex flex-col justify-end p-3 pt-12 text-white">{children}</div>
      )}
    </div>
  );
}
