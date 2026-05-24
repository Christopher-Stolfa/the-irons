import Image from "next/image";

import { ResourceList } from "@/components/organisms/ResourceList";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-start gap-0 px-6 py-16">
      <Image
        src="/the-irons.png"
        alt="The Irons"
        width={768}
        height={512}
        priority
        unoptimized
      />
      <ResourceList />
    </main>
  );
}
