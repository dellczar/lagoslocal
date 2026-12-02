import type { Metadata } from "next";
import { AppHeader } from "@/components/AppHeader";
import { ComingSoon } from "@/components/ComingSoon";

export const metadata: Metadata = { title: "Reels" };

export default function Page() {
  return (
    <>
      <AppHeader />
      <ComingSoon title="Reels" phase={5}>
        Full-screen videos from businesses near you.
      </ComingSoon>
    </>
  );
}
