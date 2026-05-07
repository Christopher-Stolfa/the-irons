import Image from "next/image";

import { ResourceList } from "@/components/organisms/ResourceList";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-start gap-12 px-6 py-16">
      <Image
        src="/the-irons.png"
        alt="The Irons"
        width={548}
        height={137}
        priority
        className="rounded-lg"
      />
      <h1 className="text-center text-4xl tracking-tight sm:text-5xl">
        Welcome to <strong className="font-bold">The Irons</strong>
      </h1>
      <ResourceList />
    </main>
  );
}
