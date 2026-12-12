import { useState, useEffect, useRef } from "react";
import { useTheme } from "hooks/useTheme";

const CustomCursor = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const cursorRef = useRef(null);
  const isVisibleRef = useRef(false);
  const { isDark } = useTheme();

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }
      if (!isVisibleRef.current) {
        isVisibleRef.current = true;
        setIsVisible(true);
      }
    };

    const handleMouseLeave = () => {
      isVisibleRef.current = false;
      setIsVisible(false);
    };
    const handleMouseEnter = () => {
      isVisibleRef.current = true;
      setIsVisible(true);
    };
    const handleMouseDown = () => setIsPressed(true);
    const handleMouseUp = () => setIsPressed(false);

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("mouseup", handleMouseUp);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  const cursorColor = isDark ? "#00d9ff" : "#0366d6";
  const glowColor = isDark
    ? "rgba(0, 217, 255, 0.4)"
    : "rgba(3, 102, 214, 0.4)";

  return (
    <div
      ref={cursorRef}
      className={`fixed top-0 left-0 pointer-events-none z-[70] transition-opacity duration-200 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Main cursor dot */}
      <div
        className={`w-3 h-3 rounded-full transition-all duration-150 ease-out ${
          isPressed ? "scale-75" : "scale-100"
        }`}
        style={{
          backgroundColor: cursorColor,
          boxShadow: `0 0 8px ${glowColor}, 0 0 16px ${glowColor}`,
        }}
      />
    </div>
  );
};

export default CustomCursor;
