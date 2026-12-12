import { useState, useEffect, useRef } from "react";
import { useTheme } from "hooks/useTheme";

// Only mounted on capable desktops (see MouseEffects), so the values are fixed
const MAX_PARTICLES = 20;
const THROTTLE_MS = 16;

const MouseTrail = () => {
  const [particles, setParticles] = useState([]);
  const { isDark } = useTheme();
  const particleIdRef = useRef(0);
  const lastMouseMoveRef = useRef(0);

  // Mouse move handler with throttling
  useEffect(() => {
    const handleMouseMove = (e) => {
      const now = Date.now();
      if (now - lastMouseMoveRef.current < THROTTLE_MS) return;
      lastMouseMoveRef.current = now;

      const newParticle = {
        id: particleIdRef.current++,
        x: e.clientX,
        y: e.clientY,
        size: Math.random() * 6 + 4,
        opacity: 1,
        life: 1,
        velocityX: (Math.random() - 0.5) * 2,
        velocityY: (Math.random() - 0.5) * 2,
        color:
          Math.random() > 0.5
            ? isDark
              ? "#00d9ff"
              : "#0366d6" // cyber-blue / professional-blue
            : isDark
            ? "#34e89e"
            : "#1e7e34", // matrix-green / success-green
      };

      setParticles((prev) => [...prev.slice(-MAX_PARTICLES + 1), newParticle]);
    };

    document.addEventListener("mousemove", handleMouseMove);
    return () => document.removeEventListener("mousemove", handleMouseMove);
  }, [isDark]);

  // Animation loop: only runs while particles are active
  const hasParticles = particles.length > 0;
  useEffect(() => {
    if (!hasParticles) return;

    let frame;
    const animate = () => {
      setParticles((prev) =>
        prev
          .map((particle) => ({
            ...particle,
            x: particle.x + particle.velocityX,
            y: particle.y + particle.velocityY,
            life: particle.life - 0.02,
            opacity: particle.life,
            size: particle.size * 0.98,
          }))
          .filter((particle) => particle.life > 0 && particle.size > 0.5)
      );

      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [hasParticles]);

  return (
    <div
      className="fixed inset-0 pointer-events-none z-30"
      style={{ mixBlendMode: isDark ? "screen" : "normal" }}
    >
      {/* Trail particles */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            left: particle.x - particle.size / 2,
            top: particle.y - particle.size / 2,
            width: particle.size,
            height: particle.size,
            background: `radial-gradient(circle, ${particle.color}, transparent)`,
            opacity: particle.opacity,
            boxShadow: `0 0 ${particle.size * 2}px ${particle.color}`,
            transform: "translate3d(0, 0, 0)", // Hardware acceleration
          }}
        />
      ))}
    </div>
  );
};

export default MouseTrail;
