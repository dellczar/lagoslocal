import Link from "next/link";
import type { ReactNode } from "react";
import { CollapsingHeader } from "@/components/CollapsingHeader";

/**
 * Single-row frosted header: title, then an optional control such as the neighbourhood chip.
 * Search and Notifications float above it (FloatingActions), so the right side is left clear.
 */
export function AppHeader({ title = "Lagos Local", children }: { title?: string; children?: ReactNode }) {
  return (
    <CollapsingHeader>
      <div className="flex min-h-11 items-center gap-2.5 pr-[100px]">
        <Link href="/" className="font-display text-xl font-extrabold tracking-[-0.03em]">
          {title}
        </Link>
        {children}
      </div>
    </CollapsingHeader>
  );
}
