import Link from "next/link";

import { ResourceImage } from "@/components/atoms/ResourceImage";
import { ResourceCardContent } from "@/components/molecules/ResourceCardContent";
import type { Resource } from "@/data/resources";

type ResourceCardProps = {
  resource: Resource;
};

export function ResourceCard({ resource }: ResourceCardProps) {
  return (
    <Link
      href={resource.href ?? `/resources/${resource.slug}`}
      className="flex items-center gap-4 rounded-lg border border-zinc-200 bg-white p-4 transition-colors hover:bg-zinc-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-900 dark:focus-visible:ring-zinc-100"
    >
      <ResourceCardContent
        title={resource.title}
        description={resource.description}
      />
      <ResourceImage src={resource.imageSrc} alt={resource.imageAlt} />
    </Link>
  );
}
