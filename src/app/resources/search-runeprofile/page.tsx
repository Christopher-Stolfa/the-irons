import type { Metadata } from "next";
import Link from "next/link";

import { RuneProfileSearch } from "@/components/organisms/RuneProfileSearch";

export const metadata: Metadata = {
  title: "Search RuneProfile · The Irons",
  description: "Look up an Old School RuneScape account on RuneProfile.",
};

export default function SearchRuneProfilePage() {
  return (
    <main className="flex flex-1 flex-col items-center px-6 py-16">
      <div className="flex w-full max-w-2xl flex-col gap-6">
        <Link
          href="/"
          className="text-sm text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
        >
          ← Back to home
        </Link>
        <header className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            🔎 Search RuneProfile
          </h1>
          <p className="text-base text-zinc-600 dark:text-zinc-400">
            Enter an Old School RuneScape display name to fetch the account
            summary from RuneProfile via the-irons-backend. The raw JSON
            response will appear below.
          </p>
        </header>
        <RuneProfileSearch />
      </div>
    </main>
  );
}
