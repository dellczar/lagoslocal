import type { Metadata } from "next";
import { AppHeader } from "@/components/AppHeader";
import { ComingSoon } from "@/components/ComingSoon";

export const metadata: Metadata = { title: "New post" };

export default function Page() {
  return (
    <>
      <AppHeader />
      <ComingSoon title="New post" phase={3}>
        Post an update, deal, new item or event in under a minute.
      </ComingSoon>
    </>
  );
}
