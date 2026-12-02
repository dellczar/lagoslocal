import { BottomNav } from "@/components/BottomNav";

/** Feed-type screens: page header + scrolling content + bottom nav (CLAUDE.md Section 4.4). */
export default function MainLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="app-shell">
      <main className="app-content flex flex-col">{children}</main>
      <BottomNav />
    </div>
  );
}
