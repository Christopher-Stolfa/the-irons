type JsonCodeBlockProps = {
  data: unknown;
};

export function JsonCodeBlock({ data }: JsonCodeBlockProps) {
  const formatted = JSON.stringify(data, null, 2);

  return (
    <pre className="max-h-[32rem] overflow-auto rounded-lg border border-zinc-200 bg-zinc-50 p-4 text-xs leading-5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100">
      <code className="font-mono">{formatted}</code>
    </pre>
  );
}
