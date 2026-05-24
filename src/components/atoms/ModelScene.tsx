"use client";

import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import { useMemo } from "react";
import type { BufferGeometry } from "three";

type ModelSceneProps = {
  geometry: BufferGeometry;
  autoRotate?: boolean;
};

/**
 * Three.js scene contents for a single character model.
 *
 * Rendered inside a drei `<View>`, so it does NOT include a `<Canvas>`.
 *
 * OSRS PLY models use Z-up with inverted Y. We apply:
 *   scale  [1, -1, 1]  → fixes face winding (det = -1, so side=DoubleSide)
 *   rotate [-π/2, 0, 0] → maps PLY Z-up → Three.js Y-up
 */
export function ModelScene({ geometry, autoRotate = true }: ModelSceneProps) {
  const cameraDistance = useMemo(() => {
    const radius = geometry.boundingSphere?.radius ?? 200;
    return radius * 3.5;
  }, [geometry]);

  return (
    <>
      <PerspectiveCamera
        makeDefault
        position={[0, 0, cameraDistance]}
        fov={35}
        near={1}
        far={cameraDistance * 4}
      />
      <ambientLight intensity={1.2} />
      <directionalLight position={[1, 2, 3]} intensity={0.6} />
      <mesh
        geometry={geometry}
        scale={[1, -1, 1]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <meshBasicMaterial vertexColors side={2} />
      </mesh>
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        autoRotate={autoRotate}
        autoRotateSpeed={1.5}
      />
    </>
  );
}
