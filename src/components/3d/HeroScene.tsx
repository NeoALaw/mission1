'use client';
/// <reference types="@react-three/fiber" />

import { Suspense, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Float, ContactShadows, Preload } from '@react-three/drei';
import { EffectComposer, Bloom, ChromaticAberration, Vignette } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import * as THREE from 'three';
import CameraModel from './CameraModel';
import ParticleField from './ParticleField';

interface HeroSceneProps {
  mouseX?: number;
  mouseY?: number;
  scrollProgress?: number;
}

function SceneContent({ mouseX = 0, mouseY = 0, scrollProgress = 0 }: HeroSceneProps) {
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.3} color="#1a3a6a" />
      <directionalLight
        position={[5, 8, 5]}
        intensity={2.5}
        color="#ffffff"
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      <directionalLight position={[-5, -2, 3]} intensity={0.8} color="#0A84FF" />
      <pointLight position={[0, 0, 6]} intensity={1.5} color="#0A84FF" distance={10} />
      <pointLight position={[-3, 3, -2]} intensity={0.6} color="#60B4FF" distance={8} />
      <pointLight position={[4, -2, 2]} intensity={0.4} color="#003080" distance={6} />
      <spotLight
        position={[0, 8, 3]}
        angle={0.3}
        penumbra={0.5}
        intensity={3}
        color="#ffffff"
        castShadow
      />

      {/* Volumetric rim light from below */}
      <pointLight position={[0, -4, 2]} intensity={0.8} color="#0A84FF" distance={8} />

      {/* Environment for reflections */}
      <Environment preset="night" />

      {/* Particle system */}
      <ParticleField count={2500} mouseX={mouseX} mouseY={mouseY} />

      {/* Main camera */}
      <Float
        speed={1.5}
        rotationIntensity={0.2}
        floatIntensity={0.4}
        floatingRange={[-0.15, 0.15]}
      >
        <CameraModel mouseX={mouseX} mouseY={mouseY} scrollProgress={scrollProgress} />
      </Float>

      {/* Ground reflection */}
      <ContactShadows
        position={[0, -2.5, 0]}
        opacity={0.4}
        scale={10}
        blur={2.5}
        far={5}
        color="#0A84FF"
      />

      {/* Post-processing */}
      <EffectComposer>
        <Bloom
          intensity={0.6}
          luminanceThreshold={0.6}
          luminanceSmoothing={0.9}
          blendFunction={BlendFunction.ADD}
        />
        <ChromaticAberration
          blendFunction={BlendFunction.NORMAL}
          offset={new THREE.Vector2(0.0005, 0.0005)}
          radialModulation={false}
          modulationOffset={0}
        />
        <Vignette eskil={false} offset={0.2} darkness={0.7} />
      </EffectComposer>

      <Preload all />
    </>
  );
}

export default function HeroScene({ mouseX = 0, mouseY = 0, scrollProgress = 0 }: HeroSceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45, near: 0.1, far: 100 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.2,
      }}
      shadows
      style={{ background: 'transparent' }}
      dpr={[1, 1.5]}
    >
      <Suspense fallback={null}>
        <SceneContent mouseX={mouseX} mouseY={mouseY} scrollProgress={scrollProgress} />
      </Suspense>
    </Canvas>
  );
}
