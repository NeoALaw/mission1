'use client';
/// <reference types="@react-three/fiber" />

import { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, Html } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import * as THREE from 'three';
import CameraModel from './CameraModel';

interface HotspotData {
  id: string;
  position: [number, number, number];
  label: string;
  description: string;
}

const HOTSPOTS: HotspotData[] = [
  { id: 'lens', position: [-0.35, 0.1, 0.8], label: 'F2.8 Lens', description: '159° native FOV • Removable lens hood • Optical stabilization' },
  { id: 'sensor', position: [0.8, 0.5, 0.3], label: '1" Sensor', description: '50MP Quad Bayer • Superior low-light • 8K capture' },
  { id: 'display', position: [0.65, 0.1, 0.8], label: '2.59" OLED', description: 'Super-responsive touch • Front 1.4" LCD • Dual display system' },
  { id: 'battery', position: [0, -0.9, 0.2], label: 'Enduro 2', description: '2150mAh • Fast charge 0-80% in 27min • 5+ hr runtime' },
];

function HotspotMarker({ hotspot, visible }: { hotspot: HotspotData; visible: boolean }) {
  const [hovered, setHovered] = useState(false);
  const [active, setActive] = useState(false);

  return (
    <group position={hotspot.position}>
      <mesh
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onClick={() => setActive(!active)}
      >
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshStandardMaterial
          color={hovered ? '#60B4FF' : '#0A84FF'}
          emissive={hovered ? '#60B4FF' : '#0A84FF'}
          emissiveIntensity={1.5}
        />
      </mesh>

      {/* Pulse ring */}
      <mesh>
        <ringGeometry args={[0.08, 0.1, 32]} />
        <meshStandardMaterial
          color="#0A84FF"
          transparent
          opacity={0.4}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Label popup */}
      {(hovered || active) && (
        <Html
          center
          position={[0, 0.3, 0]}
          style={{ pointerEvents: 'none', whiteSpace: 'nowrap' }}
        >
          <div
            style={{
              background: 'rgba(0,0,0,0.85)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(10,132,255,0.3)',
              borderRadius: '8px',
              padding: '10px 14px',
              minWidth: '180px',
            }}
          >
            <div style={{ color: '#0A84FF', fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '4px' }}>
              {hotspot.label}
            </div>
            <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '11px', lineHeight: 1.5 }}>
              {hotspot.description}
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}

export default function ProductViewerScene() {
  const [showHotspots, setShowHotspots] = useState(true);

  return (
    <div className="relative w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 50 }}
        gl={{
          antialias: true,
          alpha: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.3,
        }}
        shadows
        dpr={[1, 1.5]}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.4} color="#1a3a6a" />
          <directionalLight position={[5, 8, 5]} intensity={3} color="#ffffff" castShadow />
          <directionalLight position={[-4, -2, 3]} intensity={1} color="#0A84FF" />
          <pointLight position={[0, 0, 6]} intensity={2} color="#0A84FF" distance={12} />

          <Environment preset="studio" />

          <CameraModel interactive />

          {showHotspots && HOTSPOTS.map(h => (
            <HotspotMarker key={h.id} hotspot={h} visible={showHotspots} />
          ))}

          <ContactShadows position={[0, -2.2, 0]} opacity={0.4} scale={8} blur={3} color="#0A84FF" />

          <OrbitControls
            enablePan={false}
            enableZoom={true}
            minDistance={3}
            maxDistance={10}
            minPolarAngle={Math.PI / 6}
            maxPolarAngle={Math.PI * 0.75}
            autoRotate={false}
            rotateSpeed={0.8}
          />

          <EffectComposer>
            <Bloom intensity={0.4} luminanceThreshold={0.7} blendFunction={BlendFunction.ADD} />
            <Vignette offset={0.25} darkness={0.6} />
          </EffectComposer>
        </Suspense>
      </Canvas>

      {/* Controls overlay */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-10">
        <button
          onClick={() => setShowHotspots(!showHotspots)}
          className={`text-[10px] tracking-widest uppercase px-4 py-2 rounded-full border transition-all ${
            showHotspots
              ? 'bg-[#0A84FF]/20 border-[#0A84FF]/40 text-[#0A84FF]'
              : 'bg-transparent border-white/10 text-white/40'
          }`}
        >
          {showHotspots ? 'Hide' : 'Show'} Hotspots
        </button>
        <div className="text-[10px] text-white/30 tracking-widest uppercase flex items-center px-4">
          Drag to Rotate · Scroll to Zoom
        </div>
      </div>
    </div>
  );
}
