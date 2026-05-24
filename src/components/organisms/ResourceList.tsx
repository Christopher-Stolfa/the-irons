import { ResourceCard } from "@/components/organisms/ResourceCard";
import { resources } from "@/data/resources";

export function ResourceList() {
  return (
    <section className="flex flex-wrap items-center justify-center gap-2">
      {resources.map((resource) => (
        <ResourceCard key={resource.slug} resource={resource} />
      ))}
    </section>
  );
}
