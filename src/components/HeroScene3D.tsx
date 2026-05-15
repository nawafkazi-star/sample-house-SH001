"use client";

import { useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float, Stars } from "@react-three/drei";
import * as THREE from "three";

// Animated building block
function BuildingBlock({
  position,
  scale,
  color,
  delay,
}: {
  position: [number, number, number];
  scale: [number, number, number];
  color: string;
  delay: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const targetY = position[1];

  useEffect(() => {
    if (meshRef.current) {
      meshRef.current.position.y = targetY - 5;
    }
  }, [targetY]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = (state.clock.elapsedTime - delay) * 1.5;
    if (t > 0) {
      meshRef.current.position.y = THREE.MathUtils.lerp(
        meshRef.current.position.y,
        targetY,
        0.05
      );
    }
    // subtle sway
    meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3 + delay) * 0.04;
  });

  return (
    <mesh ref={meshRef} position={position} castShadow receiveShadow>
      <boxGeometry args={scale} />
      <meshStandardMaterial
        color={color}
        metalness={0.4}
        roughness={0.5}
        transparent
        opacity={0.9}
      />
    </mesh>
  );
}

// Crane arm
function Crane() {
  const craneRef = useRef<THREE.Group>(null!);

  useFrame((state) => {
    if (!craneRef.current) return;
    craneRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.3 - 0.3;
  });

  return (
    <group ref={craneRef} position={[3, 0, -1]}>
      {/* Vertical mast */}
      <mesh position={[0, 2, 0]} castShadow>
        <boxGeometry args={[0.15, 4, 0.15]} />
        <meshStandardMaterial color="#FF851B" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Horizontal jib */}
      <mesh position={[-1.2, 3.8, 0]} castShadow>
        <boxGeometry args={[2.5, 0.12, 0.12]} />
        <meshStandardMaterial color="#FF851B" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Counter jib */}
      <mesh position={[0.8, 3.7, 0]} castShadow>
        <boxGeometry args={[1.6, 0.1, 0.1]} />
        <meshStandardMaterial color="#FF851B" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Hook wire */}
      <mesh position={[-1.8, 2.8, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 2]} />
        <meshStandardMaterial color="#aab4c8" metalness={0.9} roughness={0.1} />
      </mesh>
      {/* Hook block */}
      <mesh position={[-1.8, 1.8, 0]} castShadow>
        <boxGeometry args={[0.25, 0.2, 0.25]} />
        <meshStandardMaterial color="#FFD700" metalness={0.9} roughness={0.1} />
      </mesh>
    </group>
  );
}

// Scaffold
function Scaffold({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[0, i * 0.6, 0]}>
          <boxGeometry args={[1.2, 0.05, 0.05]} />
          <meshStandardMaterial color="#8899aa" metalness={0.6} roughness={0.4} />
        </mesh>
      ))}
      {[-0.55, 0.55].map((x, i) => (
        <mesh key={i} position={[x, 1.2, 0]}>
          <boxGeometry args={[0.05, 2.4, 0.05]} />
          <meshStandardMaterial color="#8899aa" metalness={0.6} roughness={0.4} />
        </mesh>
      ))}
    </group>
  );
}

// Ground/Foundation
function Foundation() {
  return (
    <>
      <mesh position={[0, -0.1, 0]} receiveShadow>
        <boxGeometry args={[14, 0.2, 10]} />
        <meshStandardMaterial color="#0d1a2e" metalness={0.1} roughness={0.9} />
      </mesh>
      {/* Grid lines on ground */}
      {[-3, -1, 1, 3].map((x, i) =>
        [-2, 0, 2].map((z, j) => (
          <mesh key={`${i}-${j}`} position={[x, 0.01, z]}>
            <boxGeometry args={[1.9, 0.01, 1.9]} />
            <meshStandardMaterial
              color="#FF851B"
              transparent
              opacity={0.08}
              metalness={0}
              roughness={1}
            />
          </mesh>
        ))
      )}
    </>
  );
}

// Completed house shape (pitched roof)
function CompletedHouse({ position }: { position: [number, number, number] }) {
  return (
    <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.2}>
      <group position={position}>
        {/* Walls */}
        <mesh position={[0, 0.6, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.6, 1.2, 1.4]} />
          <meshStandardMaterial color="#1a3a5c" metalness={0.2} roughness={0.8} />
        </mesh>
        {/* Roof left */}
        <mesh
          position={[-0.44, 1.38, 0]}
          rotation={[0, 0, -Math.PI / 4]}
          castShadow
        >
          <boxGeometry args={[0.9, 0.1, 1.4]} />
          <meshStandardMaterial color="#FF851B" metalness={0.3} roughness={0.7} />
        </mesh>
        {/* Roof right */}
        <mesh
          position={[0.44, 1.38, 0]}
          rotation={[0, 0, Math.PI / 4]}
          castShadow
        >
          <boxGeometry args={[0.9, 0.1, 1.4]} />
          <meshStandardMaterial color="#FF851B" metalness={0.3} roughness={0.7} />
        </mesh>
        {/* Door */}
        <mesh position={[0, 0.3, 0.71]}>
          <boxGeometry args={[0.3, 0.6, 0.02]} />
          <meshStandardMaterial color="#FF851B" metalness={0.5} roughness={0.4} />
        </mesh>
        {/* Windows */}
        {[-0.5, 0.5].map((x, i) => (
          <mesh key={i} position={[x, 0.7, 0.71]}>
            <boxGeometry args={[0.25, 0.25, 0.02]} />
            <meshStandardMaterial color="#60a5fa" metalness={0.1} roughness={0.1} transparent opacity={0.8} />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

// Progress percentage label as 3D floating text ring
function ProgressRing() {
  const ringRef = useRef<THREE.Mesh>(null!);
  useFrame((state) => {
    if (!ringRef.current) return;
    ringRef.current.rotation.z = state.clock.elapsedTime * 0.5;
    ringRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
  });

  return (
    <mesh ref={ringRef} position={[-4.5, 1.8, 0]}>
      <torusGeometry args={[0.8, 0.06, 16, 80]} />
      <meshStandardMaterial color="#FF851B" emissive="#FF851B" emissiveIntensity={0.5} metalness={0.8} roughness={0.1} />
    </mesh>
  );
}

export default function HeroScene3D() {
  return (
    <div className="w-full h-full">
      <Canvas
        shadows
        camera={{ position: [0, 4, 10], fov: 55 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight
          position={[8, 10, 5]}
          intensity={1.2}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <pointLight position={[-4, 5, -2]} intensity={0.8} color="#FF851B" />
        <pointLight position={[4, 3, 4]} intensity={0.5} color="#60a5fa" />

        <Stars radius={80} depth={50} count={3000} factor={3} saturation={0} fade speed={1} />

        <Foundation />

        {/* Building under construction - rising blocks */}
        <BuildingBlock position={[-4, 0.5, 0]} scale={[1.6, 1, 1.6]} color="#0d2645" delay={0} />
        <BuildingBlock position={[-4, 1.5, 0]} scale={[1.6, 1, 1.6]} color="#0f2e54" delay={0.3} />
        <BuildingBlock position={[-4, 2.5, 0]} scale={[1.6, 1, 1.6]} color="#112e54" delay={0.6} />
        <BuildingBlock position={[-4, 3.3, 0]} scale={[1.6, 0.5, 1.6]} color="#14386a" delay={0.9} />

        {/* Scaffolding on the side */}
        <Scaffold position={[-5.2, 0, 0]} />
        <Scaffold position={[-2.8, 0, 0]} />

        {/* Center main tower */}
        <BuildingBlock position={[-1, 0.5, 0]} scale={[1.8, 1, 1.4]} color="#0a1e38" delay={0.2} />
        <BuildingBlock position={[-1, 1.5, 0]} scale={[1.8, 1, 1.4]} color="#0d2438" delay={0.5} />
        <BuildingBlock position={[-1, 2.5, 0]} scale={[1.8, 1, 1.4]} color="#0f2845" delay={0.8} />

        {/* Crane */}
        <Crane />

        {/* Completed house model */}
        <CompletedHouse position={[4.5, 0.2, 0]} />

        {/* Animated orbit ring */}
        <ProgressRing />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.5}
          maxPolarAngle={Math.PI / 2.2}
          minPolarAngle={Math.PI / 6}
        />
      </Canvas>
    </div>
  );
}
