import type { Metadata } from "next";
import Link from "next/link";

import { H1, H2, P } from "@/components/atoms/Elements";
import { ScrollBackdrop } from "@/components/molecules/ScrollBackdrop";

export const metadata: Metadata = {
  title: "Clan Rules · The Irons",
  description: "The official rules of The Irons clan.",
};

type Rule = {
  title: string;
  body: string[];
};

const rules: Rule[] = [
  {
    title: "1. Respect All Clan Members.",
    body: [
      "This includes but is not limited to harassment, homophobia, pedophilia, racism and sexist remarks/talk. If you have a problem with someone pm them or better yet add them to the ignore list. If the problem continues, Create a Ticket or contact a Staff member directly.",
      "🆘｜contact-staff",
    ],
  },
  {
    title: "2. No Ragging or Intentionally Interrupting a Clan Member's Gameplay.",
    body: [
      "Don't interrupt the immersion of the game to troll another for their time.",
    ],
  },
  {
    title: "3. No Extensive Trolling or Baiting",
    body: [
      "Do not add unwanted toxic comments towards members. Do not wind another member up to satisfy an unhealthy reaction. This rule is circumstantial, as we all wind our friends up from time to time but can come with worse punishments if deemed necessary.",
    ],
  },
  {
    title: "4. No Politics, Religion, or Racism Nor Excessive NSFW/Drug talk.",
    body: [
      "Keep politics & religion out of the discord & cc. We respect your beliefs. No NSFW, racist nor any other inappropriate content in any channel. Use common sense. We get it, you smoke weed; No excessive drug talk.",
    ],
  },
  {
    title: "5. Spoilers:",
    body: [
      "No spoilers for films, series, books… Again, keep it private and out of the discord & cc.",
    ],
  },
  {
    title: "6. Normal Accounts: Are Allowed",
    body: [
      "They will be allowed in clan chat. But they will not be assigned a rank similar to other iron members. Normies may not participate in events or competitions.",
    ],
  },
  {
    title: "7. Jagex ToS:",
    body: ["All Jagex rules apply in our server!"],
  },
  {
    title: "8. Advertising",
    body: [
      "Advertising other clan chats, discord servers, or other services are not permitted unless they are found within the proper channels.",
      "If you would like to add a resourceful link to another server, please contact a staff member.",
    ],
  },
  {
    title: "9. Do NOT Scam Anyone",
    body: [
      "Do not scam or lure our cc members. No second chances will be given and you will be recommended to RuneWatch. Raiding with members and get a dupe? All raid drops are assumed FFA unless otherwise stated before the raid.",
    ],
  },
  {
    title: "10. No staff impersonation:",
    body: [
      "Do not change your name into one of our staff members nor impersonate any staff members.",
    ],
  },
  {
    title: "11. Please use English in the clan chat/Discord chats.",
    body: [
      "To avoid confusing and/or depricating circumstances, please adhere to English only.",
    ],
  },
  {
    title: "12. No talk of services in the cc/discord.",
    body: [
      "We understand there are some legal services such as buying carries in raids. In order to not toe the line nor encourage talk of illegal services, please keep it to yourself and out of our community.",
    ],
  },
  {
    title: "13. Discord nickname needs to match in-game name.",
    body: [
      "Update your nickname when changing in-game name or when applying for an updated rank. This is required for moderation of the clan and for updating/purging members when we are full.",
    ],
  },
];

export default function RulesPage() {
  return (
    <main className="flex flex-1 flex-col items-center px-6 py-16">
      <div className="flex w-full flex-col gap-6">
        <Link href="/" className="text-sm text-zinc-200 hover:text-white">
          ← Back to home
        </Link>
        <ScrollBackdrop>
          <H1>Clan Rules</H1>

          <P>
            Welcome to our family, The Irons! We are an ironman community
            filled with brothers and sisters committed to both their own and
            community success.
          </P>
          <P>
            We are an active community with bi-weekly / monthly skilling +
            bossing events. Community events like Bingos, marbles, hide-n-seek,
            and more are scheduled so keep your eyes peeled for fun. If you are
            curious about what is going on, check out ⁠📆｜current-events in
            the Events section.
          </P>
          <P>
            We are happy to have you join us. If you have any questions, feel
            free to ask any of our staff members.
          </P>

          {rules.map((rule) => (
            <div key={rule.title} className="mt-6">
              <H2>{rule.title}</H2>
              {rule.body.map((paragraph, index) => (
                <P key={index}>{paragraph}</P>
              ))}
            </div>
          ))}

          <div className="mt-6">
            <H2>Additional Notes:</H2>
            <P>
              All rules are subject to change and apply to all CC members; and
              not just within the clan. It extends to discord and private
              messaging as well. We do not stand for unacceptable behaviour,
              and want to keep the clan as friendly and toxic free as possible.
            </P>
            <P>Happy Scaping!</P>
          </div>
        </ScrollBackdrop>
      </div>
    </main>
  );
}
