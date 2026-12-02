import Link from "next/link";
import type { ReactNode } from "react";
import { CollapsingHeader } from "@/components/CollapsingHeader";
import { Logo } from "@/components/Logo";

/**
 * Single-row frosted header: logo, then an optional control such as the neighbourhood chip.
 * Search and Notifications float above it (FloatingActions), so the right side is left clear.
 */
export function AppHeader({ children }: { children?: ReactNode }) {
  return (
    <CollapsingHeader>
      <div className="flex min-h-11 items-center gap-2.5 pr-[100px]">
        <Link href="/" aria-label="Lagos Local home" className="flex-none">
          <Logo tagline />
        </Link>
        {children}
      </div>
    </CollapsingHeader>
  );
}
