"use client";

import { View } from "@react-three/drei";
import { useMemo, useRef } from "react";

import { MemberLabel } from "@/components/atoms/MemberLabel";
import { ModelScene } from "@/components/atoms/ModelScene";
import { parseModelBase64 } from "@/lib/character-model";

type CharacterModelProps = {
  username: string;
  displayName: string;
  rank?: string;
  modelBase64: string | null;
};

export function CharacterModel({
  displayName,
  rank,
  modelBase64,
}: CharacterModelProps) {
  const trackRef = useRef<HTMLDivElement>(null!);

  const geometry = useMemo(() => {
    if (!modelBase64) return null;
    try {
      return parseModelBase64(modelBase64);
    } catch {
      return null;
    }
  }, [modelBase64]);

  return (
    <div className="flex flex-col items-center gap-2">
      <div ref={trackRef} className="aspect-square w-full">
        {geometry && (
          <View track={trackRef} className="h-full w-full">
            <ModelScene geometry={geometry} />
          </View>
        )}
      </div>
      <MemberLabel name={displayName} rank={rank} />
    </div>
  );
}
