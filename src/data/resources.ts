export type Resource = {
  slug: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  body: string[];
  /**
   * Override the destination URL for this resource. When omitted, the card
   * routes to `/resources/{slug}` and the dynamic page renders `body`.
   */
  href?: string;
};

export const resources: Resource[] = [
  {
    slug: "rules",
    title: "💈｜Rules",
    description: "The rules of the server",
    imageSrc:
      "https://cdn.discordapp.com/resource-channels/762221824103940096/3a8bfba209c79a9d9a92e9ddb7274591.png?size=128",
    imageAlt: "Rules",
    body: [],
    href: "/resources/rules",
  },
  {
    slug: "staff-team",
    title: "The Irons Staff Team",
    description:
      "An overview of the current staff members (moderators and keys) that keeps the ship running!",
    imageSrc:
      "https://cdn.discordapp.com/resource-channels/1294360429111545977/a639158ece11179eff6cb77f96986724.png?size=128",
    imageAlt: "The Irons Staff Team",
    body: [
      "An overview of the current staff members (moderators and keys) that keeps the ship running!",
      "Reach out to any staff member if you need help with the clan, events, or have a suggestion.",
    ],
  },
  {
    slug: "contact-staff",
    title: "🆘｜Contact Staff",
    description: "Contact staff if you have any issues in the clan",
    imageSrc:
      "https://cdn.discordapp.com/resource-channels/968873595042431106/bfbf6c007299fc15dd883cc2824ed89d.png?size=128",
    imageAlt: "Contact Staff",
    body: [
      "Contact staff if you have any issues in the clan.",
      "Use this channel for confidential matters that you don't want to discuss in public channels.",
    ],
  },
  {
    slug: "chambers-of-xeric",
    title: "🐲｜Chamber of Xerics Guide!",
    description:
      "This guide will serve as an informational piece for all users who are interested in starting Raids 1, Chambers of Xeric. Also known as Cox.",
    imageSrc:
      "https://cdn.discordapp.com/resource-channels/873974594858520636/92a07939b767bf86c21bb39a5e821b01.png?size=128",
    imageAlt: "Chambers of Xeric",
    body: [
      "This guide will serve as an informational piece for all users who are interested in starting Raids 1, Chambers of Xeric. Also known as CoX.",
      "Disclaimer:",
      "- This guide will only present basic methods, it will not include advanced techs, speed run techs etc.",
      "- Purely informational to those whom have zero knowledge of the content.",
      "- This guide applies to raids ranging in sizes of 3-7 Players.",
      "Some images credit to WDR. (some images may have outdated gear that is no longer BIS, such as Blowpipe.)",
    ],
  },
  {
    slug: "members",
    title: "👥｜Members",
    description:
      "View all clan members of The Irons with their 3D character models.",
    imageSrc:
      "https://cdn.discordapp.com/resource-channels/1294360429111545977/a639158ece11179eff6cb77f96986724.png?size=128",
    imageAlt: "Members",
    body: [],
    href: "/resources/members",
  },
  {
    slug: "search-runeprofile",
    title: "🔎｜Search RuneProfile",
    description:
      "Look up any Old School RuneScape account on RuneProfile and inspect the raw JSON response.",
    imageSrc:
      "https://cdn.discordapp.com/resource-channels/762221824103940096/3a8bfba209c79a9d9a92e9ddb7274591.png?size=128",
    imageAlt: "Search RuneProfile",
    body: [],
    href: "/resources/search-runeprofile",
  },
  {
    slug: "theater-of-blood",
    title: "🕸｜Theater of Blood Guide!",
    description:
      "This guide will serve as an informational piece for all users who are interested in starting Raids 2, Theater of Blood!",
    imageSrc:
      "https://cdn.discordapp.com/resource-channels/854137947937570836/952fb83b9921a2ce2200a5310a585aeb.png?size=128",
    imageAlt: "Theater of Blood",
    body: [
      "This guide will serve as an informational piece for all users who are interested in starting Raids 2, Theater of Blood!",
      "Mechanics, gear, and roles for each room will be covered to help you get your first completion.",
    ],
  },
];

export function getResource(slug: string): Resource | undefined {
  return resources.find((resource) => resource.slug === slug);
}
