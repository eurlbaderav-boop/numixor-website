"use client";

import { motion, useReducedMotion, useInView, useAnimation } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const easeOut = [0.22, 1, 0.36, 1] as const;

const labels = [
  { text: "Digital Products", accent: "cyan" as const },
  { text: "Audiovisual Production", accent: "orange" as const },
  { text: "Performance", accent: "cyan" as const },
];

export function ImpactContinuum({ onCircuitReady }: { onCircuitReady?: () => void } = {}) {
  const prefersReducedMotion = useReducedMotion();
  const reduced = Boolean(prefersReducedMotion);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  const orangeCtrl = useAnimation();
  const statementCtrl = useAnimation();
  const blueCtrl = useAnimation();
  const [chipsVisible, setChipsVisible] = useState(false);
  const firedRef = useRef(false);

  // Responsive zoom scale — ref avoids SSR/hydration issues
  const zoomScaleRef = useRef(1.42);
  useEffect(() => {
    const update = () => {
      zoomScaleRef.current = window.innerWidth < 768 ? 1.16 : 1.42;
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    if (reduced) {
      statementCtrl.set({ opacity: 0.55, scale: 1 });
      const timer = setTimeout(() => {
        setChipsVisible(true);
        onCircuitReady?.();
      }, 0);
      return () => clearTimeout(timer);
    }
    if (!isInView || firedRef.current) return;
    firedRef.current = true;

    // Initial hidden state — set textShadow to matchable zero so Framer can interpolate
    statementCtrl.set({
      opacity: 0,
      y: 5,
      scale: 1,
      color: "rgba(255,255,255,0.55)",
      textShadow: "0 0 0px rgba(255,120,40,0), 0 0 0px rgba(255,100,30,0)",
    });
    setChipsVisible(false);

    let alive = true;

    const run = async () => {
      // ── Phase 1: orange tear travels top line (1.4s) ──────────────────────
      orangeCtrl.start({
        left: ["-18%", "118%"],
        opacity: [0, 1, 1, 0],
        transition: {
          duration: 1.4,
          times: [0, 0.06, 0.91, 1],
          ease: [0.25, 0, 0.72, 1],
        },
      });

      // ── Phase 2: pulse reaches statement at ~820ms (near center of line) ──
      await new Promise<void>((r) => setTimeout(r, 820));
      if (!alive) return;

      const zoom = zoomScaleRef.current;

      // Cinematic zoom-in: scale up with orange tint + glow
      await statementCtrl.start({
        opacity: 1,
        y: 0,
        scale: zoom,
        color: "rgba(255, 128, 48, 0.96)",
        textShadow:
          "0 0 28px rgba(255,120,40,0.65), 0 0 56px rgba(255,100,30,0.32)",
        transition: { duration: 0.3, ease: easeOut },
      });
      if (!alive) return;

      // Cinematic zoom-out: scale returns, color settles to calm white
      await statementCtrl.start({
        scale: 1,
        opacity: 0.55,
        color: "rgba(255,255,255,0.55)",
        textShadow:
          "0 0 0px rgba(255,120,40,0), 0 0 0px rgba(255,100,30,0)",
        transition: { duration: 0.52, ease: easeOut },
      });
      if (!alive) return;

      // ── Phase 3: blue pulse starts immediately after statement settles ────
      await new Promise<void>((r) => setTimeout(r, 160));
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

      // ── Phase 4: chips reveal after pulse is underway ─────────────────────
      await new Promise<void>((r) => setTimeout(r, 130));
      if (!alive) return;
      setChipsVisible(true);

      // ── Phase 5: signal circuit fork after all chips settle (~800ms) ────────
      await new Promise<void>((r) => setTimeout(r, 800));
      if (!alive) return;
      onCircuitReady?.();
    };

    run();

    return () => {
      alive = false;
    };
  }, [isInView, reduced, orangeCtrl, statementCtrl, blueCtrl, onCircuitReady]);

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

      {/* ── Continuum content ───────────────────────────────────────────────── */}
      <div className="py-10 md:py-12">

        {/* Statement — hidden until pulse activates cinematic zoom */}
        <motion.p
          className="relative z-10 mx-auto max-w-[760px] text-center text-sm font-medium leading-relaxed tracking-[-0.01em] text-white/55 md:text-base"
          style={{ transformOrigin: "center center", willChange: "transform" }}
          initial={{ opacity: 0, y: 5, scale: 1 }}
          animate={statementCtrl}
        >
          One connected system for digital growth, visual content and business performance.
        </motion.p>

        {/* Chips — hidden until blue pulse activates them */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {labels.map((label, i) => {
            const isCyan = label.accent === "cyan";
            return (
              <motion.span
                key={label.text}
                className={`relative inline-flex items-center overflow-hidden rounded-full border px-4 py-2 text-xs font-semibold backdrop-blur-sm transition-colors duration-300 ${
                  isCyan
                    ? "border-white/10 bg-white/[0.04] text-white/72 hover:border-[#56C7FF]/30 hover:text-[#56C7FF]"
                    : "border-white/10 bg-white/[0.04] text-white/72 hover:border-[#FF4B16]/30 hover:text-[#FF4B16]"
                }`}
                initial={{ opacity: 0, y: 10, scale: 0.88 }}
                animate={
                  chipsVisible
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0, y: 10, scale: 0.88 }
                }
                transition={{
                  duration: 0.42,
                  delay: i * 0.18,
                  ease: easeOut,
                  scale: {
                    type: "spring",
                    stiffness: 220,
                    damping: 16,
                    restDelta: 0.001,
                    delay: i * 0.18,
                  },
                }}
              >
                {/* Blue activation flash — stronger, saturated */}
                {chipsVisible && !reduced && (
                  <motion.span
                    className="absolute inset-0 rounded-full border-2 border-[#56C7FF] bg-[#56C7FF]/18"
                    initial={{ opacity: 1 }}
                    animate={{ opacity: 0 }}
                    transition={{
                      duration: 0.65,
                      delay: i * 0.18 + 0.18,
                      ease: "easeOut",
                    }}
                  />
                )}
                <span className="relative z-10">{label.text}</span>
              </motion.span>
            );
          })}
        </div>
      </div>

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
