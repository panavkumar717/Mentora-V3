'use client';

import React, { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function ConnectedGlobe() {
  const globeRef = useRef<THREE.Group>(null);
  const coreMeshRef = useRef<THREE.Mesh>(null);

  const [ringPoints] = useMemo(() => {
    const points: [number, number, number][] = [];
    const count = 18;
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;
      const r = 1.3;
      points.push([
        r * Math.cos(theta) * Math.sin(phi),
        r * Math.sin(theta) * Math.sin(phi),
        r * Math.cos(phi),
      ]);
    }
    return [points];
  }, []);

  useFrame((state) => {
    if (globeRef.current) {
      globeRef.current.rotation.y = state.clock.elapsedTime * 0.25;
      globeRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.15) * 0.08;
    }
  });

  return (
    <group ref={globeRef}>
      {/* Globe Core Sphere */}
      <mesh ref={coreMeshRef}>
        <sphereGeometry args={[1.25, 32, 32]} />
        <meshStandardMaterial
          color="#FFFDF7"
          roughness={0.4}
          metalness={0.1}
          opacity={0.9}
          transparent
        />
      </mesh>

      {/* Lat/Long Wireframe Mesh */}
      <mesh scale={1.26}>
        <sphereGeometry args={[1.25, 18, 18]} />
        <meshBasicMaterial color="#FBBF24" wireframe opacity={0.35} transparent />
      </mesh>

      {/* Orbiting Education Nodes on Globe Surface */}
      {ringPoints.map((pt, idx) => (
        <group key={idx} position={pt}>
          <mesh>
            <sphereGeometry args={[0.07, 12, 12]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? '#F59E0B' : '#EA580C'}
              emissive={idx % 2 === 0 ? '#F59E0B' : '#EA580C'}
              emissiveIntensity={0.6}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export default function GlobeScene() {
  const [mounted, setMounted] = useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-full h-full min-h-[260px] flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-amber-500 border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <div className="w-full h-full min-h-[280px] relative">
      <Canvas
        camera={{ position: [0, 0, 3.8], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={1.2} />
        <directionalLight position={[4, 5, 4]} intensity={1.3} />
        <pointLight position={[-2, -2, 2]} color="#FBBF24" intensity={1} />

        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.4}>
          <ConnectedGlobe />
        </Float>

        <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.5} />
      </Canvas>
    </div>
  );
}
