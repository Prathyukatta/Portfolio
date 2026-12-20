import { useRef, useState } from "react";
import { motion } from "framer-motion";

export const TiltCard = ({
  children,
  className = "",
  glowColor = "rgba(56, 189, 248, 0.16)",
  maxTilt = 8,
}) => {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [sheen, setSheen] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    setTilt({
      rotateX: (0.5 - py) * maxTilt * 2,
      rotateY: (px - 0.5) * maxTilt * 2,
    });
    setSheen({ x: px * 100, y: py * 100, active: true });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
    setSheen((prev) => ({ ...prev, active: false }));
  };

  return (
    <div style={{ perspective: 1100 }} className="h-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{
          rotateX: tilt.rotateX,
          rotateY: tilt.rotateY,
          scale: sheen.active ? 1.015 : 1,
        }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
        style={{ transformStyle: "preserve-3d" }}
        className={`relative h-full rounded-2xl overflow-hidden ${className}`}
      >
        {/* Dynamic specular glare */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: sheen.active ? 1 : 0,
            background: `radial-gradient(360px circle at ${sheen.x}% ${sheen.y}%, ${glowColor}, transparent 65%)`,
          }}
        />
        {children}
      </motion.div>
    </div>
  );
};
