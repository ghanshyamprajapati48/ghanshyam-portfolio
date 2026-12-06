import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export default function LoadingScreen({ onComplete }) {
  const prefersReducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      onComplete?.();
      return undefined;
    }

    const start = performance.now();
    const duration = 900;
    let rafId;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 180);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReducedMotion, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#06070a] px-6"
          aria-label="Loading portfolio"
        >
          {/* Ambient radial glow */}
          <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-sky-500/15 blur-[100px]" />

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35 }}
            className="relative flex flex-col items-center gap-6"
          >
            {/* Monogram emblem */}
            <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-slate-800 bg-[#0b0e15] shadow-2xl">
              <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-sky-500/40 via-indigo-500/20 to-emerald-400/30 opacity-60 blur-[2px]" />
              <span className="font-display relative text-2xl font-bold tracking-tight text-white">
                GP<span className="text-sky-400">.</span>
              </span>
            </div>

            <div className="flex w-56 flex-col items-center gap-2.5">
              <div className="flex w-full items-center justify-between font-mono text-xs text-slate-400">
                <span>initializing.portfolio</span>
                <span className="text-sky-400">{progress}%</span>
              </div>
              <div className="h-1 w-full overflow-hidden rounded-full bg-slate-800/90">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-sky-400 via-indigo-400 to-emerald-400"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
