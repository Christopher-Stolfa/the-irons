import type { Metadata } from "next";
import Link from "next/link";

import { MembersSection } from "@/components/organisms/MembersSection";

export const metadata: Metadata = {
  title: "Members · The Irons",
  description:
    "View all clan members of The Irons with their 3D character models.",
};

export default function MembersPage() {
  return (
    <main className="flex flex-1 max-w-3xl flex-col justify-center items-center px-6 py-16">
      <div className="flex w-full flex-col gap-6">
        <Link
          href="/"
          className="text-sm text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
        >
          ← Back to home
        </Link>
        <MembersSection />
      </div>
    </main>
  );
}
