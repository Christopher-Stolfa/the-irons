import { ResourceDescription } from "@/components/atoms/ResourceDescription";
import { ResourceTitle } from "@/components/atoms/ResourceTitle";

type ResourceCardContentProps = {
  title: string;
  description: string;
};

export function ResourceCardContent({
  title,
  description,
}: ResourceCardContentProps) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-1">
      <ResourceTitle>{title}</ResourceTitle>
      <ResourceDescription>{description}</ResourceDescription>
    </div>
  );
}
