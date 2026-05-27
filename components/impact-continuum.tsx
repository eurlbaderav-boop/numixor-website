"use client";

import { motion, useReducedMotion, useInView, useAnimation } from "framer-motion";
import { useRef, useEffect } from "react";

const easeOut = [0.22, 1, 0.36, 1] as const;

export function ImpactContinuum({ onCircuitReady }: { onCircuitReady?: () => void } = {}) {
  const prefersReducedMotion = useReducedMotion();
  const reduced = Boolean(prefersReducedMotion);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  const orangeCtrl = useAnimation();
  const blueCtrl = useAnimation();
  const firedRef = useRef(false);

  useEffect(() => {
    if (reduced) {
      onCircuitReady?.();
      return;
    }
    if (!isInView || firedRef.current) return;
    firedRef.current = true;

    let alive = true;

    const run = async () => {
      orangeCtrl.start({
        left: ["-18%", "118%"],
        opacity: [0, 1, 1, 0],
        transition: {
          duration: 1.4,
          times: [0, 0.06, 0.91, 1],
          ease: [0.25, 0, 0.72, 1],
        },
      });

      await new Promise<void>((r) => setTimeout(r, 1000));
      if (!alive) return;

      blueCtrl.start({
        left: ["-12%", "112%"],
        opacity: [0, 1, 1, 0],
        transition: {
          duration: 0.88,
          times: [0, 0.07, 0.89, 1],
          ease: [0.25, 0, 0.72, 1],
        },
      });

      await new Promise<void>((r) => setTimeout(r, 900));
      if (!alive) return;
      onCircuitReady?.();
    };

    run();

    return () => {
      alive = false;
    };
  }, [isInView, reduced, orangeCtrl, blueCtrl, onCircuitReady]);

  return (
    <section ref={sectionRef} className="relative mx-auto w-full max-w-[1320px] px-5 md:px-6">

      {/* ── Top energy line (3px, premium) ─────────────────────────────────── */}
      <div className="relative h-[3px] w-full overflow-hidden rounded-full">
        {/* Persistent base — visible at rest */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#56C7FF]/50 to-transparent" />

        {/* Orange tear — always rendered, revealed via orangeCtrl */}
        <motion.div
          className="absolute top-0 left-0"
          style={{
            width: 190,
            height: 11,
            marginTop: -4,
            borderRadius: 9999,
            background:
              "linear-gradient(90deg, transparent 0%, rgba(255,100,22,0.15) 10%, #FF5820 36%, #FF4B16 50%, rgba(255,100,22,0.15) 90%, transparent 100%)",
            boxShadow:
              "0 0 22px 8px rgba(255,75,22,0.6), 0 0 46px 16px rgba(255,75,22,0.25)",
          }}
          initial={{ left: "-20%", opacity: 0 }}
          animate={orangeCtrl}
        />
      </div>

      <div className="py-2 md:py-3" />

      {/* ── Bottom energy line (2px, continues toward cards) ───────────────── */}
      <div className="relative h-[2px] w-full overflow-hidden rounded-full">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/14 to-transparent" />

        {/* Blue pulse — always rendered, revealed via blueCtrl */}
        <motion.div
          className="absolute top-0 left-0"
          style={{
            width: 120,
            height: 7,
            marginTop: -2.5,
            borderRadius: 9999,
            background:
              "linear-gradient(90deg, transparent, #56C7FF, #7ad4ff, #56C7FF, transparent)",
            boxShadow:
              "0 0 18px 6px rgba(86,199,255,0.58), 0 0 36px 12px rgba(86,199,255,0.24)",
          }}
          initial={{ left: "-15%", opacity: 0 }}
          animate={blueCtrl}
        />
      </div>
    </section>
  );
}
