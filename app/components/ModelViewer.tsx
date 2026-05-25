"use client";

import { Suspense, useRef, useEffect, useLayoutEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, OrbitControls, Environment, Center } from "@react-three/drei";
import gsap from "gsap";
import * as THREE from "three";

useGLTF.preload("/7a502116-504d-4f04-8bda-25ce2b53e995.glb");

// Final resting values dialled in with the tweaker
const FINAL = {
  position: { x: 0.24, y: 0, z: 0 },
  rotation: { x: 0.62, y: -1.1, z: -0.1 },
  scale: 1.27,
} as const;

function Model() {
  const { scene } = useGLTF("/7a502116-504d-4f04-8bda-25ce2b53e995.glb");
  const groupRef = useRef<THREE.Group>(null);

  useLayoutEffect(() => {
    const g = groupRef.current;
    if (!g) return;

    // Start state: far below and tilted on Z
    g.position.set(FINAL.position.x, -0.5, FINAL.position.z);
    g.rotation.set(FINAL.rotation.x, FINAL.rotation.y, -0.6);
    g.scale.setScalar(FINAL.scale);

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.to(g.position, { y: FINAL.position.y, duration: 1.4 }, 0)
      .to(g.rotation, { z: FINAL.rotation.z, duration: 1.6 }, 0);

    return () => { tl.kill(); };
  }, []);

  // keep useFrame alive for future auto-rotate if needed
  useFrame(() => {});

  return (
    <group ref={groupRef}>
      <Center disableY>
        <primitive object={scene} />
      </Center>
    </group>
  );
}

function Loader() {
  return (
    <mesh>
      {/* <sphereGeometry args={[0.2, 16, 16]} /> */}
      <meshStandardMaterial color="#a1a1aa" wireframe />
    </mesh>
  );
}

export default function ModelViewer() {
  return (
    <Canvas
      camera={{ position: [0, 0, 4], fov: 45 }}
      gl={{
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1,
      }}
      dpr={[1, 2]}
      style={{ width: "100%", height: "100%" }}
    >
      <Suspense fallback={<Loader />}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} castShadow />
        <directionalLight position={[-5, -2, -5]} intensity={0.3} />
        <Environment preset="studio" />
        <Model />
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          minDistance={0.5}
          maxDistance={20}
        />
      </Suspense>
    </Canvas>
  );
}
