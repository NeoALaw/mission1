'use client';
/// <reference types="@react-three/fiber" />

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Text } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import { motion, useScroll, useTransform } from 'framer-motion';
import * as THREE from 'three';
import { Suspense } from 'react';

interface ExplodedPartProps {
  position: [number, number, number];
  targetPosition: [number, number, number];
  color: string;
  emissive: string;
  size: [number, number, number];
  progress: number;
  label?: string;
}

function ExplodedPart({ position, targetPosition, color, emissive, size, progress, label }: ExplodedPartProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!groupRef.current) return;
    const p = progress;
    groupRef.current.position.x = position[0] + (targetPosition[0] - position[0]) * p;
    groupRef.current.position.y = position[1] + (targetPosition[1] - position[1]) * p;
    groupRef.current.position.z = position[2] + (targetPosition[2] - position[2]) * p;
    groupRef.current.rotation.y = p * 0.4;
    groupRef.current.rotation.x = p * 0.2;
  });

  return (
    <group ref={groupRef}>
      <mesh ref={meshRef} castShadow>
        <boxGeometry args={size} />
        <meshPhysicalMaterial
          color={color}
          emissive={emissive}
          emissiveIntensity={0.3 + progress * 0.5}
          roughness={0.15}
          metalness={0.85}
          clearcoat={0.8}
        />
      </mesh>
    </group>
  );
}

function ConnectorLine({ start, end, opacity }: { start: [number,number,number]; end: [number,number,number]; opacity: number }) {
  const points = useMemo(() => [new THREE.Vector3(...start), new THREE.Vector3(...end)], [start, end]);
  const geom = useMemo(() => new THREE.BufferGeometry().setFromPoints(points), [points]);

  return (
    <line geometry={geom}>
      <lineBasicMaterial color="#0A84FF" transparent opacity={opacity * 0.4} />
    </line>
  );
}

interface ExplodedSceneProps {
  progress: number;
}

function SceneContent({ progress }: ExplodedSceneProps) {
  const parts = [
    // Body
    { position: [0,0,0] as [number,number,number], target: [0,0,0] as [number,number,number], color: '#1a1a1a', emissive: '#111', size: [2.2,1.8,1.0] as [number,number,number] },
    // Lens
    { position: [0,0,0.5] as [number,number,number], target: [-0.4,0.2,3.5] as [number,number,number], color: '#0a0a0a', emissive: '#001840', size: [1.0,1.0,0.4] as [number,number,number] },
    // Sensor
    { position: [0,0,0] as [number,number,number], target: [0.2,-0.3,2.5] as [number,number,number], color: '#002266', emissive: '#0A84FF', size: [1.0,0.8,0.1] as [number,number,number] },
    // GP3 Processor
    { position: [0,0,-0.2] as [number,number,number], target: [1.8,0,2.0] as [number,number,number], color: '#1a1a2e', emissive: '#0A84FF', size: [0.6,0.6,0.08] as [number,number,number] },
    // Battery
    { position: [0,-0.3,-0.3] as [number,number,number], target: [-1.6,-0.5,2.0] as [number,number,number], color: '#1a2a1a', emissive: '#00AA44', size: [0.7,0.5,0.4] as [number,number,number] },
    // Display
    { position: [0.6,0,0.5] as [number,number,number], target: [0,0.8,2.8] as [number,number,number], color: '#001830', emissive: '#0A84FF', size: [0.8,0.6,0.05] as [number,number,number] },
    // Front display
    { position: [-0.3,0,0.52] as [number,number,number], target: [-2.0,0.3,2.5] as [number,number,number], color: '#001020', emissive: '#003366', size: [0.5,0.4,0.04] as [number,number,number] },
    // Microphone module
    { position: [0,0.85,0] as [number,number,number], target: [0,2.5,1.5] as [number,number,number], color: '#2a2a2a', emissive: '#333', size: [1.6,0.15,0.6] as [number,number,number] },
  ];

  return (
    <>
      <ambientLight intensity={0.4} color="#1a3a6a" />
      <directionalLight position={[5,8,5]} intensity={2.5} color="#ffffff" castShadow />
      <directionalLight position={[-4,-2,3]} intensity={0.8} color="#0A84FF" />
      <pointLight position={[0,0,6]} intensity={2} color="#0A84FF" distance={15} />
      <pointLight position={[2,2,2]} intensity={0.6} color="#60B4FF" />
      <Environment preset="night" />

      {parts.map((part, i) => (
        <ExplodedPart
          key={i}
          position={part.position}
          targetPosition={part.target}
          color={part.color}
          emissive={part.emissive}
          size={part.size}
          progress={Math.max(0, Math.min(1, (progress - i * 0.08) * 2.5))}
        />
      ))}

      {/* Connection lines between parts - appear as they separate */}
      {progress > 0.2 && (
        <>
          <ConnectorLine start={[0,0,0]} end={[-0.4+progress*2,0.2,3.5*progress]} opacity={progress} />
          <ConnectorLine start={[0,0,0]} end={[1.8*progress,0,2.0*progress]} opacity={progress * 0.7} />
          <ConnectorLine start={[0,0,0]} end={[-1.6*progress,-0.5,2.0*progress]} opacity={progress * 0.6} />
        </>
      )}

      <EffectComposer>
        <Bloom intensity={0.8} luminanceThreshold={0.4} luminanceSmoothing={0.9} blendFunction={BlendFunction.ADD} />
        <Vignette offset={0.25} darkness={0.7} />
      </EffectComposer>
    </>
  );
}

export default function ExplodedScene({ progress }: ExplodedSceneProps) {
  return (
    <Canvas
      camera={{ position: [2, 1.5, 7], fov: 45 }}
      gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.3 }}
      shadows
      dpr={[1, 1.5]}
      style={{ background: 'transparent' }}
    >
      <Suspense fallback={null}>
        <SceneContent progress={progress} />
      </Suspense>
    </Canvas>
  );
}
