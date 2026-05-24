import type { ReactNode } from "react";

type ScrollBackdropProps = {
  children: ReactNode;
};

export function ScrollBackdrop({ children }: ScrollBackdropProps) {
  return (
    <div className="relative mx-auto w-full max-w-[765px]">
      <div className="mx-1 bg-[url('/scroll_backdrop_body.gif')] bg-[length:100%_auto] bg-center bg-repeat-y px-[30px] py-[50px]">
        {children}
      </div>
      <div className="pointer-events-none absolute -top-[11px] left-0 aspect-[765/50] w-full bg-[url('/scroll_backdrop_top.gif')] bg-[length:100%_100%] bg-no-repeat" />
      <div className="pointer-events-none absolute -bottom-[11px] left-0 aspect-[765/50] w-full bg-[url('/scroll_backdrop_bottom.gif')] bg-[length:100%_100%] bg-no-repeat" />
    </div>
  );
}
