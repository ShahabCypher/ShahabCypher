import { useRef, useMemo, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const CyberGrid = ({ isDark }) => {
  const materialRef = useRef();
  const invalidate = useThree((state) => state.invalidate);

  // Create grid geometry
  const geometry = useMemo(() => {
    const gridSize = 20;
    const divisions = 40;
    const step = gridSize / divisions;
    const positions = [];

    // Horizontal lines
    for (let i = 0; i <= divisions; i++) {
      const y = -gridSize / 2 + i * step;
      positions.push(-gridSize / 2, y, 0);
      positions.push(gridSize / 2, y, 0);
    }

    // Vertical lines
    for (let i = 0; i <= divisions; i++) {
      const x = -gridSize / 2 + i * step;
      positions.push(x, -gridSize / 2, 0);
      positions.push(x, gridSize / 2, 0);
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(positions, 3)
    );

    return geometry;
  }, []);

  useEffect(() => {
    if (materialRef.current) {
      materialRef.current.color.set(isDark ? "#00d9ff" : "#0366d6");
      materialRef.current.opacity = isDark ? 0.25 : 0.2;
      materialRef.current.needsUpdate = true;
    }
    invalidate();
  }, [isDark, invalidate]);

  useFrame((state) => {
    if (!materialRef.current) return;

    const time = state.clock.getElapsedTime();

    // Pulsing effect
    const pulseIntensity = isDark
      ? 0.3 + Math.sin(time * 0.5) * 0.2
      : 0.18 + Math.sin(time * 0.5) * 0.08;
    materialRef.current.opacity = pulseIntensity;

    // Color shifting, in place: no new Color per frame
    const hue = (time * 0.1) % 1;
    if (isDark) {
      materialRef.current.color.setHSL(hue * 0.3 + 0.5, 1, 0.5);
    } else {
      materialRef.current.color.setHSL(hue * 0.2 + 0.52, 0.85, 0.35);
    }
  });

  return (
    <group position={[0, 0, -10]} rotation={[-Math.PI / 3, 0, 0]}>
      {/* Each pair of points is its own segment: a clean grid, half the segments of one joined line */}
      <lineSegments geometry={geometry}>
        <lineBasicMaterial
          ref={materialRef}
          color={isDark ? "#00d9ff" : "#0366d6"}
          transparent
          opacity={0.2}
          blending={isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
        />
      </lineSegments>
    </group>
  );
};

export default CyberGrid;
