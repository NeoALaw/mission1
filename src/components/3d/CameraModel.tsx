'use client';
/// <reference types="@react-three/fiber" />

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, MeshReflectorMaterial } from '@react-three/drei';
import * as THREE from 'three';

interface CameraModelProps {
  mouseX?: number;
  mouseY?: number;
  scrollProgress?: number;
  interactive?: boolean;
}

export default function CameraModel({ mouseX = 0, mouseY = 0, scrollProgress = 0, interactive = false }: CameraModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const bodyRef = useRef<THREE.Mesh>(null);
  const lensRef = useRef<THREE.Mesh>(null);
  const timeRef = useRef(0);
  const isDragging = useRef(false);
  const lastMouse = useRef({ x: 0, y: 0 });
  const rotationRef = useRef({ x: 0.2, y: 0 });

  // Materials
  const bodyMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0x1a1a1a),
    roughness: 0.15,
    metalness: 0.8,
    envMapIntensity: 1.5,
    clearcoat: 0.8,
    clearcoatRoughness: 0.1,
  }), []);

  const lensMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0x050505),
    roughness: 0.0,
    metalness: 0.9,
    transmission: 0.3,
    thickness: 0.5,
    envMapIntensity: 3.0,
    clearcoat: 1.0,
  }), []);

  const accentMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color(0x0A84FF),
    roughness: 0.3,
    metalness: 0.9,
    emissive: new THREE.Color(0x0A84FF),
    emissiveIntensity: 0.4,
  }), []);

  const redAccentMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color(0xFF3B30),
    roughness: 0.4,
    metalness: 0.6,
    emissive: new THREE.Color(0xFF3B30),
    emissiveIntensity: 0.3,
  }), []);

  const screenMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color(0x0A84FF),
    roughness: 0.1,
    metalness: 0.0,
    emissive: new THREE.Color(0x003080),
    emissiveIntensity: 0.6,
  }), []);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    timeRef.current += delta;

    if (interactive && isDragging.current) return;

    if (interactive) {
      groupRef.current.rotation.x += (rotationRef.current.x - groupRef.current.rotation.x) * 0.1;
      groupRef.current.rotation.y += (rotationRef.current.y - groupRef.current.rotation.y) * 0.1;
    } else {
      // Idle float + mouse parallax
      const idleY = Math.sin(timeRef.current * 0.4) * 0.15;
      const idleX = Math.cos(timeRef.current * 0.3) * 0.05;
      groupRef.current.position.y = idleY - scrollProgress * 3;
      groupRef.current.rotation.y = mouseX * 0.5 + Math.sin(timeRef.current * 0.2) * 0.1;
      groupRef.current.rotation.x = mouseY * 0.3 + idleX;
    }

    // Lens subtle pulse
    if (lensRef.current) {
      const scale = 1 + Math.sin(timeRef.current * 1.5) * 0.005;
      lensRef.current.scale.setScalar(scale);
    }
  });

  const handlePointerDown = (e: any) => {
    if (!interactive) return;
    isDragging.current = true;
    lastMouse.current = { x: e.clientX, y: e.clientY };
    e.stopPropagation();
  };

  const handlePointerMove = (e: any) => {
    if (!interactive || !isDragging.current) return;
    const dx = (e.clientX - lastMouse.current.x) * 0.01;
    const dy = (e.clientY - lastMouse.current.y) * 0.01;
    rotationRef.current.y += dx;
    rotationRef.current.x += dy;
    lastMouse.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = () => { isDragging.current = false; };

  return (
    <group
      ref={groupRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
    >
      {/* Main body */}
      <RoundedBox args={[2.2, 1.8, 1.0]} radius={0.12} smoothness={8} ref={bodyRef as any}>
        <primitive object={bodyMaterial} attach="material" />
      </RoundedBox>

      {/* Front face */}
      <mesh position={[0, 0, 0.51]}>
        <planeGeometry args={[2.15, 1.75]} />
        <meshStandardMaterial color={0x111111} roughness={0.2} metalness={0.9} />
      </mesh>

      {/* Lens housing */}
      <mesh position={[-0.35, 0.1, 0.56]} ref={lensRef as any}>
        <cylinderGeometry args={[0.52, 0.52, 0.12, 64]} />
        <meshStandardMaterial color={0x0a0a0a} roughness={0.1} metalness={0.95} />
      </mesh>

      {/* Lens outer ring */}
      <mesh position={[-0.35, 0.1, 0.62]}>
        <cylinderGeometry args={[0.5, 0.5, 0.04, 64]} />
        <primitive object={lensMaterial} attach="material" />
      </mesh>

      {/* Lens glass */}
      <mesh position={[-0.35, 0.1, 0.65]}>
        <circleGeometry args={[0.38, 64]} />
        <meshPhysicalMaterial
          color={0x001144}
          roughness={0.0}
          metalness={0.1}
          transmission={0.95}
          thickness={0.3}
          envMapIntensity={5}
        />
      </mesh>

      {/* Lens inner rings */}
      {[0.28, 0.18, 0.09].map((r, i) => (
        <mesh key={i} position={[-0.35, 0.1, 0.66]}>
          <ringGeometry args={[r - 0.01, r, 64]} />
          <meshStandardMaterial color={0x0a1a3a} roughness={0.0} metalness={0.8} transparent opacity={0.6} />
        </mesh>
      ))}

      {/* Front display (right side) */}
      <mesh position={[0.65, 0.1, 0.52]}>
        <planeGeometry args={[0.7, 0.55]} />
        <primitive object={screenMaterial} attach="material" />
      </mesh>

      {/* Screen border */}
      <mesh position={[0.65, 0.1, 0.515]}>
        <planeGeometry args={[0.74, 0.59]} />
        <meshStandardMaterial color={0x222222} roughness={0.5} metalness={0.8} />
      </mesh>

      {/* GoPro dots (brand) */}
      <group position={[0.45, -0.45, 0.52]}>
        {[0, 1, 2, 3].map(i => (
          <mesh key={i} position={[i * 0.09 - 0.135, 0, 0.001]}>
            <boxGeometry args={[0.06, 0.06, 0.001]} />
            <primitive object={i < 3 ? accentMaterial : new THREE.MeshStandardMaterial({ color: 0xffffff })} attach="material" />
          </mesh>
        ))}
      </group>

      {/* Red record button top */}
      <mesh position={[-0.3, 0.92, 0]}>
        <cylinderGeometry args={[0.07, 0.07, 0.06, 32]} />
        <primitive object={redAccentMaterial} attach="material" />
      </mesh>

      {/* Power button */}
      <mesh position={[0.9, 0, 0.52]}>
        <cylinderGeometry args={[0.06, 0.06, 0.04, 32]} />
        <meshStandardMaterial color={0x333333} roughness={0.4} metalness={0.8} />
      </mesh>

      {/* Side buttons */}
      {[-0.3, 0, 0.3].map((y, i) => (
        <mesh key={i} position={[-1.13, y, 0]}>
          <boxGeometry args={[0.04, 0.15, 0.2]} />
          <meshStandardMaterial color={0x2a2a2a} roughness={0.3} metalness={0.9} />
        </mesh>
      ))}

      {/* Mission 1 text plane */}
      <mesh position={[0.5, -0.1, 0.521]}>
        <planeGeometry args={[0.6, 0.15]} />
        <meshStandardMaterial color={0xffffff} roughness={0.8} metalness={0.0} transparent opacity={0.9} />
      </mesh>

      {/* Subtle edge glow */}
      <mesh position={[0, 0, 0.49]} rotation={[0, 0, 0]}>
        <planeGeometry args={[2.25, 1.85]} />
        <meshStandardMaterial
          color={0x0A84FF}
          transparent
          opacity={0.03}
          emissive={0x0A84FF}
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* Back display */}
      <mesh position={[0, 0, -0.52]}>
        <planeGeometry args={[1.6, 1.3]} />
        <meshStandardMaterial
          color={0x001830}
          roughness={0.05}
          metalness={0.1}
          emissive={0x001830}
          emissiveIntensity={0.4}
        />
      </mesh>
    </group>
  );
}
