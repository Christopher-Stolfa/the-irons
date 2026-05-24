type ErrorMessageProps = {
  children: string;
};

export function ErrorMessage({ children }: ErrorMessageProps) {
  return (
    <p
      role="alert"
      className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/50 dark:text-red-300"
    >
      {children}
    </p>
  );
}
