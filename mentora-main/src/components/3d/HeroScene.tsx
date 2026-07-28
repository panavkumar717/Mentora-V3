'use client';

import React, { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshWobbleMaterial, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

// 3D Floating Open Book Component
function FloatingBook() {
  const groupRef = useRef<THREE.Group>(null);
  const leftPageRef = useRef<THREE.Mesh>(null);
  const rightPageRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.15;
      groupRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.3) * 0.08;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.2, 0]} scale={1.1}>
      {/* Book Spine */}
      <mesh position={[0, -0.05, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.08, 1.8, 16]} />
        <meshStandardMaterial color="#B45309" roughness={0.3} metalness={0.2} />
      </mesh>

      {/* Left Cover */}
      <mesh position={[-0.75, -0.08, 0]} rotation={[0, -0.2, 0]} castShadow>
        <boxGeometry args={[1.4, 0.06, 1.8]} />
        <meshStandardMaterial color="#F59E0B" roughness={0.2} />
      </mesh>

      {/* Right Cover */}
      <mesh position={[0.75, -0.08, 0]} rotation={[0, 0.2, 0]} castShadow>
        <boxGeometry args={[1.4, 0.06, 1.8]} />
        <meshStandardMaterial color="#F59E0B" roughness={0.2} />
      </mesh>

      {/* Left Pages Block */}
      <mesh position={[-0.7, 0.04, 0]} rotation={[0, -0.15, 0]}>
        <boxGeometry args={[1.3, 0.18, 1.7]} />
        <meshStandardMaterial color="#FFFDF7" roughness={0.6} />
      </mesh>

      {/* Right Pages Block */}
      <mesh position={[0.7, 0.04, 0]} rotation={[0, 0.15, 0]}>
        <boxGeometry args={[1.3, 0.18, 1.7]} />
        <meshStandardMaterial color="#FFFDF7" roughness={0.6} />
      </mesh>

      {/* Floating Turning Page */}
      <mesh ref={leftPageRef} position={[0, 0.25, 0]} rotation={[0, 0, 0.2]}>
        <planeGeometry args={[1.2, 1.6, 16, 16]} />
        <meshStandardMaterial color="#FEF3C7" side={THREE.DoubleSide} roughness={0.5} opacity={0.9} transparent />
      </mesh>
    </group>
  );
}

// Glowing Soft AI Orb
function GlowingAIOrb() {
  const orbRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (orbRef.current) {
      const t = state.clock.elapsedTime;
      orbRef.current.position.y = 1.3 + Math.sin(t * 1.5) * 0.15;
      orbRef.current.rotation.y = t * 0.5;
    }
  });

  return (
    <group>
      <mesh ref={orbRef} position={[0, 1.3, 0]}>
        <sphereGeometry args={[0.55, 32, 32]} />
        <MeshWobbleMaterial
          color="#FBBF24"
          emissive="#F59E0B"
          emissiveIntensity={0.6}
          roughness={0.1}
          factor={0.3}
          speed={1.5}
          transparent
          opacity={0.85}
        />
      </mesh>

      {/* Inner Glowing Core */}
      <mesh position={[0, 1.3, 0]} scale={0.35}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>
    </group>
  );
}

// Orbiting Knowledge Nodes
function OrbitingNodes() {
  const nodesRef = useRef<THREE.Group>(null);

  const nodes = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => {
      const angle = (i / 7) * Math.PI * 2;
      const radius = 2.2 + (i % 2) * 0.4;
      return {
        id: i,
        angle,
        radius,
        speed: 0.4 + (i % 3) * 0.2,
        yOffset: (i - 3) * 0.25,
        color: i % 2 === 0 ? '#F97316' : '#F59E0B',
        size: 0.09 + (i % 3) * 0.03,
      };
    });
  }, []);

  useFrame((state) => {
    if (nodesRef.current) {
      nodesRef.current.rotation.y = state.clock.elapsedTime * 0.25;
    }
  });

  return (
    <group ref={nodesRef}>
      {nodes.map((node) => {
        const x = Math.cos(node.angle) * node.radius;
        const z = Math.sin(node.angle) * node.radius;
        return (
          <group key={node.id} position={[x, node.yOffset, z]}>
            <mesh>
              <sphereGeometry args={[node.size, 16, 16]} />
              <meshStandardMaterial color={node.color} emissive={node.color} emissiveIntensity={0.5} />
            </mesh>

            {/* Subtle orbital connection line to center */}
            <line>
              <bufferGeometry
                attach="geometry"
                onUpdate={(self) => {
                  self.setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(-x * 0.4, -node.yOffset * 0.4, -z * 0.4)]);
                }}
              />
              <lineBasicMaterial color="#FBBF24" opacity={0.25} transparent />
            </line>
          </group>
        );
      })}
    </group>
  );
}

// Floating Dust Light Particles
function FloatingParticles() {
  const particlesRef = useRef<THREE.Points>(null);

  const [positions, colors] = useMemo(() => {
    const count = 120;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const color1 = new THREE.Color('#F59E0B');
    const color2 = new THREE.Color('#F97316');

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 6;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8;

      const mixedColor = color1.clone().lerp(color2, Math.random());
      col[i * 3] = mixedColor.r;
      col[i * 3 + 1] = mixedColor.g;
      col[i * 3 + 2] = mixedColor.b;
    }
    return [pos, col];
  }, []);

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.05;
      particlesRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.06} vertexColors transparent opacity={0.6} sizeAttenuation />
    </points>
  );
}

// Main 3D Hero Scene Canvas Container
export default function HeroScene() {
  const [mounted, setMounted] = useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-full h-full min-h-[420px] flex items-center justify-center rounded-3xl bg-amber-50/40 border border-amber-200/40">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-full border-2 border-amber-500 border-t-transparent animate-spin" />
          <span className="text-xs font-medium text-navy-700/60">Loading 3D AI Tutor...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full min-h-[440px] relative">
      <Canvas
        camera={{ position: [0, 1.2, 5.5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={1.2} />
        <directionalLight position={[5, 8, 5]} intensity={1.5} color="#FFFDF7" castShadow />
        <pointLight position={[-4, -2, -2]} intensity={0.8} color="#FBBF24" />
        <pointLight position={[0, 2, 2]} intensity={1.2} color="#F97316" />

        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
          <FloatingBook />
          <GlowingAIOrb />
          <OrbitingNodes />
          <FloatingParticles />
        </Float>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          maxPolarAngle={Math.PI / 2 + 0.1}
          minPolarAngle={Math.PI / 3}
          rotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
}
