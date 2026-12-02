import type { Metadata } from "next";
import { AppHeader } from "@/components/AppHeader";
import { ComingSoon } from "@/components/ComingSoon";

export const metadata: Metadata = { title: "Explore" };

export default function Page() {
  return (
    <>
      <AppHeader />
      <ComingSoon title="Explore" phase={6}>
        Search Lagos businesses by name, category or on the map.
      </ComingSoon>
    </>
  );
}
