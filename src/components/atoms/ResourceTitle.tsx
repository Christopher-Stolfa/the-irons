type ResourceTitleProps = {
  children: string;
};

export function ResourceTitle({ children }: ResourceTitleProps) {
  return (
    <div className="text-base font-bold text-zinc-900 dark:text-zinc-50">
      {children}
    </div>
  );
}
