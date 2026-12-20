import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export const MouseSpotlight = () => {
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);

  const springX = useSpring(mouseX, { stiffness: 120, damping: 24, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 24, mass: 0.4 });

  useEffect(() => {
    const handleMove = (e) => {
      mouseX.set(e.clientX - 280);
      mouseY.set(e.clientY - 280);
    };
    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: springX, y: springY }}
      className="pointer-events-none fixed top-0 left-0 z-0 w-[560px] h-[560px] rounded-full opacity-55 blur-[110px] hidden md:block"
    >
      <div className="w-full h-full rounded-full bg-gradient-to-tr from-blue-600/20 via-sky-500/15 to-violet-600/25" />
    </motion.div>
  );
};
