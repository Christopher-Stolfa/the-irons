type ResourceDescriptionProps = {
  children: string;
};

export function ResourceDescription({ children }: ResourceDescriptionProps) {
  return (
    <p className="line-clamp-3 text-sm text-zinc-600 dark:text-zinc-400">
      {children}
    </p>
  );
}
