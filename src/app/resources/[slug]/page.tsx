import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ResourceImage } from "@/components/atoms/ResourceImage";
import { getResource, resources } from "@/data/resources";

type ResourcePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return resources
    .filter((resource) => !resource.href)
    .map((resource) => ({ slug: resource.slug }));
}

export async function generateMetadata({
  params,
}: ResourcePageProps): Promise<Metadata> {
  const { slug } = await params;
  const resource = getResource(slug);

  if (!resource) {
    return { title: "Resource not found · The Irons" };
  }

  return {
    title: `${resource.title} · The Irons`,
    description: resource.description,
  };
}

export default async function ResourcePage({ params }: ResourcePageProps) {
  const { slug } = await params;
  const resource = getResource(slug);

  if (!resource || resource.href) {
    notFound();
  }

  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-16">
      <article className="flex w-full max-w-2xl flex-col gap-6">
        <Link
          href="/"
          className="text-sm text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
        >
          ← Back to home
        </Link>
        <header className="flex items-center gap-4">
          <ResourceImage src={resource.imageSrc} alt={resource.imageAlt} />
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            {resource.title}
          </h1>
        </header>
        <div className="flex flex-col gap-4 text-base leading-7 text-zinc-700 dark:text-zinc-300">
          {resource.body.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </article>
    </main>
  );
}
