import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export function H1({ children }: Props) {
  return (
    <h1 className="mb-5 text-center font-['Times_New_Roman',serif] text-[2.5rem] font-bold text-[#6D4211] [text-shadow:1px_1px_1px_#000000]">
      {children}
    </h1>
  );
}

export function H2({ children }: Props) {
  return (
    <h2 className="mb-[30px] text-center text-[1.2rem] font-bold text-black">
      {children}
    </h2>
  );
}

export function P({ children }: Props) {
  return <p className="text-[0.9rem] text-black">{children}</p>;
}

export function Article({ children }: Props) {
  return (
    <article className="relative mx-auto block w-[540px] overflow-hidden py-5">
      {children}
    </article>
  );
}
