type MemberLabelProps = {
  name: string;
  rank?: string;
};

export function MemberLabel({ name, rank }: MemberLabelProps) {
  return (
    <div className="flex flex-col items-center gap-0.5 text-center">
      <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
        {name}
      </span>
      {rank && (
        <span className="text-xs text-zinc-500 dark:text-zinc-400">{rank}</span>
      )}
    </div>
  );
}
