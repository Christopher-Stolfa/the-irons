import Link from "next/link";

import type { Resource } from "@/data/resources";

type ResourceCardProps = {
  resource: Resource;
};

const cardStyle: React.CSSProperties = {
  backgroundImage: "url('/osrs-card-bg.gif')",
  backgroundRepeat: "no-repeat",
  backgroundPosition: "center",
  backgroundSize: "contain",
  width: 152,
  height: 126,
  display: "inline-flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  padding: 16,
  textAlign: "center",
  textDecoration: "none",
};

export function ResourceCard({ resource }: ResourceCardProps) {
  return (
    <Link
      href={resource.href ?? `/resources/${resource.slug}`}
      style={cardStyle}
      className="hover:brightness-125 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
    >
      <span className="text-xs font-bold text-white drop-shadow-[1px_1px_2px_rgba(0,0,0,0.9)]">
        {resource.title}
      </span>
    </Link>
  );
}
