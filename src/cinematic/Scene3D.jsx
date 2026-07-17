// Scene3D.jsx — Three.js 3D objects for CinematicEngine
//
// Renders floating 3D coins or geometric shapes using @remotion/three
// Overlay pada CinematicEngine untuk depth dan visual richness
//
// Types:
//   - 'coins': Gold coins berputar (tips_hemat, challenge)
//   - 'shapes': Geometric shapes (octahedron, torus, icosahedron)

import React, { useMemo } from 'react';
import { ThreeCanvas } from '@remotion/three';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import * as THREE from 'three';

// ============================================================================
// 3D Coin — gold metallic disc
// ============================================================================

const Coin = ({ position, rotation, scale = 1, time, seed }) => {
  const floatY = Math.sin(time * 0.8 + seed) * 0.3;
  const spinSpeed = 0.5 + (seed % 3) * 0.2;

  return (
    <mesh
      position={[position[0], position[1] + floatY, position[2]]}
      rotation={[rotation[0], time * spinSpeed + seed, rotation[2]]}
      scale={[scale, scale, scale]}
    >
      <cylinderGeometry args={[0.5, 0.5, 0.08, 32]} />
      <meshStandardMaterial
        color="#f59e0b"
        metalness={0.9}
        roughness={0.2}
        emissive="#b45309"
        emissiveIntensity={0.15}
      />
    </mesh>
  );
};

// ============================================================================
// 3D Geometric Shape — octahedron, torus, icosahedron
// ============================================================================

const GeometricShape = ({ type, position, rotation, scale = 1, time, seed, color }) => {
  const floatY = Math.sin(time * 0.6 + seed) * 0.4;
  const rotSpeed = 0.3 + (seed % 4) * 0.15;

  const geometry = useMemo(() => {
    switch (type) {
      case 'octahedron':
        return <octahedronGeometry args={[0.5, 0]} />;
      case 'torus':
        return <torusGeometry args={[0.4, 0.15, 16, 32]} />;
      case 'icosahedron':
        return <icosahedronGeometry args={[0.45, 0]} />;
      default:
        return <octahedronGeometry args={[0.5, 0]} />;
    }
  }, [type]);

  return (
    <mesh
      position={[position[0], position[1] + floatY, position[2]]}
      rotation={[time * rotSpeed, time * rotSpeed * 0.7 + seed, rotation[2]]}
      scale={[scale, scale, scale]}
    >
      {geometry}
      <meshStandardMaterial
        color={color}
        metalness={0.7}
        roughness={0.3}
        emissive={color}
        emissiveIntensity={0.1}
        transparent
        opacity={0.85}
      />
    </mesh>
  );
};

// ============================================================================
// Scene3D Component — main export
// ============================================================================

export const Scene3D = ({ type = 'coins', count = 6 }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const time = frame / fps;

  // Generate object positions
  const objects = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2;
      const radius = 2.5 + (i % 3) * 0.5;
      const shapes = ['octahedron', 'torus', 'icosahedron'];
      const colors = ['#22c55e', '#3b82f6', '#06b6d4', '#8b5cf6'];

      return {
        id: i,
        position: [
          Math.cos(angle) * radius,
          (i % 2 === 0 ? 1 : -1) * (0.5 + (i % 3) * 0.3),
          -2 + (i % 3) * -0.5,
        ],
        rotation: [0, 0, 0],
        scale: 0.6 + (i % 4) * 0.15,
        seed: i * 42,
        shapeType: shapes[i % 3],
        color: colors[i % 4],
      };
    });
  }, [count]);

  // Fade in objects sequentially
  const getOpacity = (index) => {
    const delay = index * 8;
    return Math.min(1, Math.max(0, (frame - delay) / 20));
  };

  return (
    <div
      style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        opacity: Math.min(1, frame / 30), // Fade in first second
      }}
    >
      <ThreeCanvas
        width={width}
        height={height}
        style={{ position: 'absolute', top: 0, left: 0 }}
        camera={{ position: [0, 0, 6], fov: 50 }}
        gl={{ alpha: true, antialias: true }}
      >
        {/* Ambient light — soft global illumination */}
        <ambientLight intensity={0.4} />

        {/* Main point light — MoneyQ green accent */}
        <pointLight
          position={[3, 4, 5]}
          intensity={1.2}
          color="#22c55e"
          distance={15}
        />

        {/* Secondary fill light — cool blue */}
        <pointLight
          position={[-3, -2, 4]}
          intensity={0.6}
          color="#3b82f6"
          distance={12}
        />

        {/* Back rim light — warm gold */}
        <pointLight
          position={[0, 3, -5]}
          intensity={0.4}
          color="#f59e0b"
          distance={10}
        />

        {/* Render 3D objects */}
        {objects.map((obj) => {
          const opacity = getOpacity(obj.id);
          if (opacity <= 0) return null;

          if (type === 'coins') {
            return (
              <Coin
                key={obj.id}
                position={obj.position}
                rotation={obj.rotation}
                scale={obj.scale * opacity}
                time={time}
                seed={obj.seed}
              />
            );
          }

          return (
            <GeometricShape
              key={obj.id}
              type={obj.shapeType}
              position={obj.position}
              rotation={obj.rotation}
              scale={obj.scale * opacity}
              time={time}
              seed={obj.seed}
              color={obj.color}
            />
          );
        })}
      </ThreeCanvas>
    </div>
  );
};

export default Scene3D;
