import { SectionHeading } from "@/components/atoms/SectionHeading";
import { ResourceCard } from "@/components/organisms/ResourceCard";
import { resources } from "@/data/resources";

export function ResourceList() {
  return (
    <section className="flex w-full max-w-2xl flex-col gap-3">
      <SectionHeading>Resources</SectionHeading>
      <div className="flex flex-col gap-2">
        {resources.map((resource) => (
          <ResourceCard key={resource.slug} resource={resource} />
        ))}
      </div>
    </section>
  );
}
