"use client";

import { View } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useQuery } from "@tanstack/react-query";

import { SectionHeading } from "@/components/atoms/SectionHeading";
import { CharacterModel } from "@/components/molecules/CharacterModel";
import { fetchClanMembersWithModels } from "@/lib/clan";

const CLAN_NAME = "The Irons";

export function MembersGrid() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["clan-members-with-models", CLAN_NAME],
    queryFn: ({ signal }) => fetchClanMembersWithModels(CLAN_NAME, signal),
  });

  return (
    <section className="flex w-full max-w-3xl flex-col gap-3">
      <SectionHeading>Members</SectionHeading>

      {isLoading && (
        <div className="flex items-center justify-center py-12">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-zinc-500 border-t-zinc-200" />
        </div>
      )}

      {error && (
        <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/50 dark:text-red-300">
          {error instanceof Error ? error.message : "Failed to load clan members."}
        </p>
      )}

      {data && (
        <>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {data.members.map((member) => (
              <CharacterModel
                key={member.username}
                username={member.username}
                displayName={member.username}
                rank={member.clan.title}
                modelBase64={member.playerModelBase64}
              />
            ))}
          </div>
          <Canvas
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100vw",
              height: "100vh",
              pointerEvents: "none",
            }}
            gl={{ alpha: true }}
          >
            <View.Port />
          </Canvas>
        </>
      )}
    </section>
  );
}
