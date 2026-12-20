import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export const LoadingCurtain = ({ onReady }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      onReady?.();
    }, 950);
    return () => clearTimeout(timer);
  }, [onReady]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-50 bg-[#03050c] flex flex-col items-center justify-center px-6"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center gap-5"
          >
            <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600/30 to-violet-600/30 border border-sky-400/40 flex items-center justify-center shadow-[0_0_50px_rgba(56,189,248,0.28)]">
              <span className="font-mono-code text-lg font-bold text-white">
                KP
              </span>
            </div>

            <div className="text-center space-y-1">
              <p className="font-mono-code text-xs uppercase tracking-[0.28em] text-sky-400">
                Initializing 3D Environment
              </p>
              <p className="text-sm text-slate-400">
                Katta Prathyusha · Full Stack Developer
              </p>
            </div>

            <div className="w-56 h-1 rounded-full bg-white/10 overflow-hidden">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.85, ease: "easeInOut" }}
                className="w-full h-full bg-gradient-to-r from-sky-400 via-blue-500 to-violet-500"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
