"use client";

import type { FormEvent } from "react";

import { SearchInput } from "@/components/atoms/SearchInput";
import { SubmitButton } from "@/components/atoms/SubmitButton";

type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  placeholder?: string;
  isLoading?: boolean;
  submitLabel?: string;
  loadingLabel?: string;
};

export function SearchBar({
  value,
  onChange,
  onSubmit,
  placeholder,
  isLoading = false,
  submitLabel = "Search",
  loadingLabel = "Searching…",
}: SearchBarProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit();
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full gap-2">
      <SearchInput
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        disabled={isLoading}
        aria-label={placeholder ?? "Search"}
      />
      <SubmitButton disabled={isLoading || value.trim().length === 0}>
        {isLoading ? loadingLabel : submitLabel}
      </SubmitButton>
    </form>
  );
}
