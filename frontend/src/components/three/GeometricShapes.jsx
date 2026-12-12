import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const FloatingShape = ({
  position,
  geometry,
  rotationSpeed,
  scale = 1,
  color,
  lightColor,
  isDark,
}) => {
  const mesh = useRef();

  useFrame((state) => {
    if (!mesh.current) return;

    const time = state.clock.getElapsedTime();
    mesh.current.rotation.x = time * rotationSpeed.x;
    mesh.current.rotation.y = time * rotationSpeed.y;
    mesh.current.rotation.z = time * rotationSpeed.z;

    // Gentle floating motion
    mesh.current.position.y = position[1] + Math.sin(time + position[0]) * 0.5;
  });

  return (
    <mesh ref={mesh} position={position} scale={scale}>
      <primitive object={geometry} />
      <meshBasicMaterial
        color={isDark ? color : lightColor}
        transparent
        opacity={isDark ? 0.3 : 0.35}
        wireframe
      />
    </mesh>
  );
};

// Module scope: geometries are built once, not on every render
const shapes = [
  {
    position: [-8, 2, -5],
    geometry: new THREE.OctahedronGeometry(1),
    rotationSpeed: { x: 0.01, y: 0.02, z: 0 },
    scale: 1.5,
    color: "#00d9ff", // cyber-blue
    lightColor: "#0366d6",
  },
  {
    position: [6, -3, -3],
    geometry: new THREE.IcosahedronGeometry(1),
    rotationSpeed: { x: 0.02, y: 0.01, z: 0.01 },
    scale: 1,
    color: "#34e89e", // matrix-green
    lightColor: "#1e7e34",
  },
  {
    position: [-4, -2, -8],
    geometry: new THREE.TetrahedronGeometry(1),
    rotationSpeed: { x: 0.015, y: 0.025, z: 0.005 },
    scale: 1.2,
    color: "#00d9ff",
    lightColor: "#0366d6",
  },
  {
    position: [8, 4, -6],
    geometry: new THREE.DodecahedronGeometry(1),
    rotationSpeed: { x: 0.008, y: 0.015, z: 0.012 },
    scale: 0.8,
    color: "#34e89e",
    lightColor: "#1e7e34",
  },
  {
    position: [0, 5, -4],
    geometry: new THREE.OctahedronGeometry(1),
    rotationSpeed: { x: 0.012, y: 0.008, z: 0.02 },
    scale: 1.3,
    color: "#00ffff", // light cyan
    lightColor: "#0891b2",
  },
  {
    position: [-6, 1, -2],
    geometry: new THREE.IcosahedronGeometry(1),
    rotationSpeed: { x: 0.01, y: 0.03, z: 0.005 },
    scale: 0.9,
    color: "#34e89e",
    lightColor: "#1e7e34",
  },
];

const GeometricShapes = ({ isDark }) => (
  <group>
    {shapes.map((shape, index) => (
      <FloatingShape key={index} {...shape} isDark={isDark} />
    ))}
  </group>
);

export default GeometricShapes;
