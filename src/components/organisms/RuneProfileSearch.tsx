"use client";

import { useRef, useState } from "react";

import { ErrorMessage } from "@/components/atoms/ErrorMessage";
import { JsonCodeBlock } from "@/components/atoms/JsonCodeBlock";
import { SearchBar } from "@/components/molecules/SearchBar";
import {
  RuneProfileSearchError,
  searchRuneProfile,
  type RuneProfileSummary,
} from "@/lib/runeprofile";

type Status =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "success"; username: string; data: RuneProfileSummary }
  | { kind: "error"; message: string };

export function RuneProfileSearch() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const inFlight = useRef<AbortController | null>(null);

  async function handleSubmit() {
    inFlight.current?.abort();
    const controller = new AbortController();
    inFlight.current = controller;

    setStatus({ kind: "loading" });
    try {
      const data = await searchRuneProfile(query, controller.signal);
      if (controller.signal.aborted) return;
      setStatus({ kind: "success", username: query.trim(), data });
    } catch (error) {
      if (controller.signal.aborted) return;
      if (error instanceof DOMException && error.name === "AbortError") return;
      const message =
        error instanceof RuneProfileSearchError
          ? error.message
          : "Something went wrong. Please try again.";
      setStatus({ kind: "error", message });
    }
  }

  return (
    <div className="flex w-full flex-col gap-4">
      <SearchBar
        value={query}
        onChange={setQuery}
        onSubmit={handleSubmit}
        placeholder="RuneScape display name (e.g. Zezima)"
        isLoading={status.kind === "loading"}
      />

      {status.kind === "error" && <ErrorMessage>{status.message}</ErrorMessage>}

      {status.kind === "success" && (
        <div className="flex flex-col gap-2">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Showing results for{" "}
            <span className="font-semibold text-zinc-900 dark:text-zinc-50">
              {status.username}
            </span>
            .
          </p>
          <JsonCodeBlock data={status.data} />
        </div>
      )}

      {status.kind === "idle" && (
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Enter a username and press Search to fetch the account summary from
          RuneProfile.
        </p>
      )}
    </div>
  );
}
