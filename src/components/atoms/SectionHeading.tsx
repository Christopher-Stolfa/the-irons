import type { ReactNode } from "react";

type SectionHeadingProps = {
  children: ReactNode;
};

export function SectionHeading({ children }: SectionHeadingProps) {
  return (
    <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
      {children}
    </h2>
  );
}
