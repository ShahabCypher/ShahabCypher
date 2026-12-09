import { useState, useEffect, useRef } from "react";
import { useTheme } from "hooks/useTheme";

const RippleEffect = () => {
  const [ripples, setRipples] = useState([]);
  const { isDark } = useTheme();
  const rippleIdRef = useRef(0);

  // Animation loop for ripples
  useEffect(() => {
    const animateRipples = () => {
      setRipples((prev) =>
        // Nothing to animate: keep the same array so React skips the render
        prev.length
          ? prev
              .map((ripple) => {
                const age = Date.now() - ripple.timestamp;
                const progress = age / 1000; // 1 second duration

                return {
                  ...ripple,
                  size: progress * 300, // Max size 300px
                  opacity: Math.max(0, 0.8 - progress),
                };
              })
              .filter((ripple) => ripple.opacity > 0)
          : prev
      );

      frame = requestAnimationFrame(animateRipples);
    };

    let frame = requestAnimationFrame(animateRipples);
    return () => cancelAnimationFrame(frame);
  }, []);

  // Click event listener
  useEffect(() => {
    const handleClick = (e) => {
      // Only create ripples on left click and not on interactive elements
      if (
        e.button !== 0 ||
        e.target.closest("button, a, input, textarea, select")
      )
        return;

      const newRipple = {
        id: rippleIdRef.current++,
        x: e.clientX,
        y: e.clientY,
        size: 0,
        opacity: 0.8,
        timestamp: Date.now(),
      };
      setRipples((prev) => [...prev, newRipple]);
    };

    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const color = isDark ? "#00d9ff" : "#0366d6";

  return (
    <div className="fixed inset-0 pointer-events-none z-20">
      {ripples.map((ripple) => (
        <div
          key={ripple.id}
          className="absolute rounded-full border-2"
          style={{
            left: ripple.x - ripple.size / 2,
            top: ripple.y - ripple.size / 2,
            width: ripple.size,
            height: ripple.size,
            borderColor: color,
            opacity: ripple.opacity,
            boxShadow: `0 0 ${ripple.size / 10}px ${color}`,
            transform: "translate3d(0, 0, 0)",
          }}
        />
      ))}
    </div>
  );
};

export default RippleEffect;
