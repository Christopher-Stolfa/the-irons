"use client";

import dynamic from "next/dynamic";

const MembersGrid = dynamic(
  () =>
    import("@/components/organisms/MembersGrid").then((m) => m.MembersGrid),
  { ssr: false },
);

export function MembersSection() {
  return <MembersGrid />;
}
