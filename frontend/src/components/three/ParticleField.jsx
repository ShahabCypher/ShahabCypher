import { useRef, useState, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const fillParticleColors = (colors, count, isDark) => {
  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const choice = (i * 0.6180339887) % 1;
    if (choice < 0.4) {
      // Blue
      colors[i3] = isDark ? 0 : 0.01;
      colors[i3 + 1] = isDark ? 0.85 : 0.4;
      colors[i3 + 2] = isDark ? 1 : 0.84;
    } else if (choice < 0.7) {
      // Green
      colors[i3] = isDark ? 0.2 : 0.12;
      colors[i3 + 1] = isDark ? 0.9 : 0.5;
      colors[i3 + 2] = isDark ? 0.6 : 0.2;
    } else {
      // Cyan / Teal
      colors[i3] = isDark ? 0.6 : 0.03;
      colors[i3 + 1] = isDark ? 1 : 0.57;
      colors[i3 + 2] = isDark ? 1 : 0.7;
    }
  }
};

const ParticleField = ({ count, isDark }) => {
  const points = useRef();
  const invalidate = useThree((state) => state.invalidate);

  // Generate random particles in 3D space, once per mount
  const [particlePositions] = useState(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      // Random positions in a cube
      positions[i3] = (Math.random() - 0.5) * 20;
      positions[i3 + 1] = (Math.random() - 0.5) * 20;
      positions[i3 + 2] = (Math.random() - 0.5) * 10;
    }

    fillParticleColors(colors, count, isDark);

    return { positions, colors };
  });

  useEffect(() => {
    if (!points.current) return;
    const colorAttr = points.current.geometry.attributes.color;
    fillParticleColors(colorAttr.array, count, isDark);
    colorAttr.needsUpdate = true;
    invalidate();
  }, [count, isDark, invalidate]);

  // Animation loop
  useFrame((state) => {
    if (!points.current) return;

    const time = state.clock.getElapsedTime();
    const positions = points.current.geometry.attributes.position.array;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      // Gentle floating motion
      positions[i3 + 1] += Math.sin(time + i * 0.01) * 0.002;
      positions[i3] += Math.cos(time + i * 0.005) * 0.001;

      // Pull particles within 3 units of the centre toward it
      const dx = -positions[i3];
      const dy = -positions[i3 + 1];
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < 3) {
        const force = (3 - distance) / 3;
        positions[i3] += dx * force * 0.01;
        positions[i3 + 1] += dy * force * 0.01;
      }

      // Wrap particles around the scene
      if (positions[i3 + 1] > 10) positions[i3 + 1] = -10;
      if (positions[i3 + 1] < -10) positions[i3 + 1] = 10;
      if (positions[i3] > 10) positions[i3] = -10;
      if (positions[i3] < -10) positions[i3] = 10;
    }

    points.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={particlePositions.positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={particlePositions.colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        vertexColors
        transparent
        opacity={isDark ? 0.6 : 0.75}
        blending={isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
      />
    </points>
  );
};

export default ParticleField;
