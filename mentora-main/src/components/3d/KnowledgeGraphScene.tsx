'use client';

import React, { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Text, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

interface SubjectNode {
  id: string;
  name: string;
  mastery: number; // 0-100
  category: string;
  pos: [number, number, number];
  color: string;
}

const NODES_DATA: SubjectNode[] = [
  { id: 'math', name: 'Calculus III', mastery: 94, category: 'STEM', pos: [-1.8, 1.1, 0.4], color: '#F59E0B' },
  { id: 'physics', name: 'Quantum Physics', mastery: 68, category: 'STEM', pos: [1.9, 1.2, -0.3], color: '#EA580C' },
  { id: 'cs', name: 'Neural Nets', mastery: 92, category: 'Tech', pos: [2.1, -0.8, 0.5], color: '#D97706' },
  { id: 'bio', name: 'Genomics', mastery: 85, category: 'Science', pos: [-1.9, -1.0, -0.4], color: '#F59E0B' },
  { id: 'ethics', name: 'AI Ethics', mastery: 96, category: 'Humanities', pos: [0, 1.9, -0.8], color: '#F97316' },
  { id: 'logic', name: 'Symbolic Logic', mastery: 89, category: 'Math', pos: [0, -1.9, 0.6], color: '#FBBF24' },
];

function CenterStudentCore({ activeNode }: { activeNode: string | null }) {
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (coreRef.current) {
      coreRef.current.rotation.y = state.clock.elapsedTime * 0.4;
      coreRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Central Student Avatar Node */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[0.7, 2]} />
        <meshStandardMaterial
          color="#FBBF24"
          emissive="#F59E0B"
          emissiveIntensity={0.6}
          roughness={0.2}
          wireframe={false}
        />
      </mesh>

      {/* Wireframe outer aura */}
      <mesh scale={1.2}>
        <icosahedronGeometry args={[0.7, 1]} />
        <meshBasicMaterial color="#F97316" wireframe opacity={0.3} transparent />
      </mesh>

      <Text
        position={[0, -1.1, 0]}
        fontSize={0.22}
        color="#0F172A"
        anchorX="center"
        anchorY="middle"
        font="https://fonts.gstatic.com/s/plusjakartasans/v8/LKM58m0i5bpHn3E0y3H6HqU.woff2"
      >
        AI Knowledge Twin
      </Text>
    </group>
  );
}

function GraphNodes({
  nodes,
  activeNode,
  onSelectNode,
}: {
  nodes: SubjectNode[];
  activeNode: string | null;
  onSelectNode: (id: string) => void;
}) {
  const linesRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (linesRef.current) {
      linesRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <group ref={linesRef}>
      {nodes.map((node) => {
        const isSelected = activeNode === node.id;
        const scale = isSelected ? 1.3 : 1;

        return (
          <group key={node.id} position={node.pos}>
            {/* Subject Node Sphere */}
            <mesh
              scale={scale}
              onClick={(e) => {
                e.stopPropagation();
                onSelectNode(node.id);
              }}
            >
              <sphereGeometry args={[0.3, 32, 32]} />
              <meshStandardMaterial
                color={node.color}
                emissive={isSelected ? '#F97316' : node.color}
                emissiveIntensity={isSelected ? 0.9 : 0.4}
                roughness={0.3}
              />
            </mesh>

            {/* Label Text */}
            <Text
              position={[0, 0.48, 0]}
              fontSize={0.18}
              color="#0F172A"
              anchorX="center"
              anchorY="middle"
            >
              {`${node.name} (${node.mastery}%)`}
            </Text>

            {/* Connecting line to Central Core */}
            <line>
              <bufferGeometry
                attach="geometry"
                onUpdate={(self) => {
                  self.setFromPoints([
                    new THREE.Vector3(0, 0, 0),
                    new THREE.Vector3(-node.pos[0], -node.pos[1], -node.pos[2]),
                  ]);
                }}
              />
              <lineBasicMaterial
                color={isSelected ? '#F97316' : '#FBBF24'}
                linewidth={isSelected ? 2 : 1}
                opacity={isSelected ? 0.9 : 0.35}
                transparent
              />
            </line>
          </group>
        );
      })}
    </group>
  );
}

export default function KnowledgeGraphScene() {
  const [mounted, setMounted] = useState(false);
  const [activeNode, setActiveNode] = useState<string | null>('math');

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-full h-full min-h-[380px] flex items-center justify-center rounded-3xl bg-cream-100 border border-amber-200/40">
        <div className="flex flex-col items-center gap-2">
          <div className="w-10 h-10 rounded-full border-2 border-amber-500 border-t-transparent animate-spin" />
          <span className="text-xs text-navy-700/60 font-medium">Initializing Graph Mesh...</span>
        </div>
      </div>
    );
  }

  const selectedNodeInfo = NODES_DATA.find((n) => n.id === activeNode) || NODES_DATA[0];

  return (
    <div className="w-full h-full min-h-[400px] relative rounded-3xl overflow-hidden glass-card p-2">
      {/* Subject Info Floating Badge */}
      <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-md p-3 rounded-2xl border border-amber-200/60 shadow-sm max-w-[220px]">
        <div className="text-[10px] font-bold uppercase tracking-wider text-amber-600">Active Node Mastery</div>
        <div className="text-sm font-bold text-navy-900">{selectedNodeInfo.name}</div>
        <div className="w-full bg-cream-200 h-2 rounded-full mt-2 overflow-hidden">
          <div
            className="bg-gradient-to-r from-amber-500 to-orange-500 h-full rounded-full transition-all duration-500"
            style={{ width: `${selectedNodeInfo.mastery}%` }}
          />
        </div>
        <div className="flex justify-between items-center text-[11px] text-navy-600 mt-1">
          <span>{selectedNodeInfo.category}</span>
          <span className="font-semibold text-amber-600">{selectedNodeInfo.mastery}% Mastered</span>
        </div>
      </div>

      <Canvas
        camera={{ position: [0, 0, 5.2], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={1.1} />
        <directionalLight position={[4, 6, 4]} intensity={1.4} />
        <pointLight position={[-3, -3, 2]} color="#FBBF24" intensity={1} />

        <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.3}>
          <CenterStudentCore activeNode={activeNode} />
          <GraphNodes nodes={NODES_DATA} activeNode={activeNode} onSelectNode={setActiveNode} />
        </Float>

        <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.5} />
      </Canvas>
    </div>
  );
}
