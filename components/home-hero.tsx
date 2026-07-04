"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useSpring,
  useMotionValue,
  useTransform,
} from "framer-motion";

const easeOut = [0.22, 1, 0.36, 1] as const;

const IMPACT_CHARS = ["i", "m", "p", "a", "c", "t"] as const;
const LETTER_SPRING = { stiffness: 220, damping: 22, mass: 0.3 } as const;
const GLOW_SPRING = { stiffness: 180, damping: 26 } as const;

function MagneticLetter({
  char,
  isDesktop,
  reduced,
}: {
  char: string;
  isDesktop: boolean;
  reduced: boolean;
}) {
  const xMv = useMotionValue(0);
  const yMv = useMotionValue(0);
  const springX = useSpring(xMv, LETTER_SPRING);
  const springY = useSpring(yMv, LETTER_SPRING);
  const spanRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!isDesktop || reduced) return;
    const RADIUS = 120;
    const MAX_X = 2.5;
    const MAX_Y = 1.5;

    const onMove = (e: MouseEvent) => {
      const el = spanRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
      if (dist > RADIUS) { xMv.set(0); yMv.set(0); return; }
      const f = (1 - dist / RADIUS) ** 1.4;
      xMv.set(((e.clientX - cx) / RADIUS) * MAX_X * 2 * f);
      yMv.set(((e.clientY - cy) / RADIUS) * MAX_Y * 2 * f);
    };
    const onLeave = () => { xMv.set(0); yMv.set(0); };
    window.addEventListener("mousemove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [isDesktop, reduced, xMv, yMv]);

  return (
    <motion.span
      ref={spanRef}
      aria-hidden="true"
      style={{ x: springX, y: springY, display: "inline-block" }}
    >
      {char}
    </motion.span>
  );
}

function MagneticImpact({
  isDesktop,
  reduced,
}: {
  isDesktop: boolean;
  reduced: boolean;
}) {
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const glowMv = useMotionValue(0);
  const glowSpring = useSpring(glowMv, GLOW_SPRING);
  const glowOpacity = useTransform(glowSpring, [0, 1], [0, 0.5]);

  useEffect(() => {
    if (!isDesktop || reduced) return;
    const RADIUS = 140;
    const onMove = (e: MouseEvent) => {
      const el = wrapperRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      glowMv.set(Math.max(0, 1 - Math.hypot(e.clientX - cx, e.clientY - cy) / RADIUS));
    };
    const onLeave = () => glowMv.set(0);
    window.addEventListener("mousemove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [isDesktop, reduced, glowMv]);

  return (
    <motion.span
      ref={wrapperRef}
      className="relative inline-block"
      aria-label="impact"
    >
      {/* Persistent warm orange ambient glow behind impact */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-4 -inset-y-2 rounded-xl"
        style={{
          background:
            "radial-gradient(ellipse at 50% 60%, rgba(86,199,255,0.14) 0%, rgba(56,199,255,0.06) 50%, transparent 80%)",
          filter: "blur(10px)",
        }}
      />
      {/* Proximity glow backdrop */}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-3 -inset-y-1 rounded-lg blur-xl"
        style={{
          opacity: glowOpacity,
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(86,199,255,0.3) 0%, rgba(56,189,248,0.2) 55%, rgba(125,211,252,0.08) 80%, transparent 100%)",
        }}
      />
      {/* Shimmer gradient container — clips gradient to all letter text */}
      <motion.span
        className="relative bg-gradient-to-r from-[#7dd3fc] via-[#56C7FF] to-[#38bdf8] bg-clip-text text-transparent"
        style={{ backgroundSize: "200% 100%", display: "inline-block" }}
        animate={reduced ? undefined : { backgroundPosition: ["0% 0", "100% 0", "0% 0"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        {IMPACT_CHARS.map((char) => (
          <MagneticLetter key={char} char={char} isDesktop={isDesktop} reduced={reduced} />
        ))}
      </motion.span>
    </motion.span>
  );
}

const labelVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

const lineVariants = {
  hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

const fadeUpVariants = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0 },
};

const visualVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.93, rotateY: 6 },
  visible: { opacity: 1, y: 0, scale: 1, rotateY: 0 },
};

const exploreButtonVariants = {
  rest: { y: 0, boxShadow: "0 12px 32px rgba(14,165,233,0.22)" },
  hover: { y: -3, boxShadow: "0 18px 44px rgba(14,165,233,0.38)" },
};

const exploreArrowVariants = {
  rest: { x: 0 },
  hover: { x: 5 },
};

const productsButtonVariants = {
  rest: {
    y: 0,
    boxShadow: "0 0 0 rgba(249,115,22,0)",
    borderColor: "rgba(255,255,255,0.12)",
  },
  hover: {
    y: -3,
    boxShadow: "0 10px 30px rgba(249,115,22,0.18)",
    borderColor: "rgba(249,115,22,0.45)",
  },
};

const TITLE_SWEEP_GRADIENT =
  "linear-gradient(105deg, rgba(255,255,255,0.94) 0%, rgba(255,255,255,0.94) 34%, #56C7FF 44%, #7ad4ff 50%, #FF4B16 58%, #ff8a5c 64%, rgba(255,255,255,0.96) 76%, rgba(255,255,255,0.94) 100%)";

const titleSweepStyle = {
  backgroundImage: TITLE_SWEEP_GRADIENT,
  backgroundSize: "260% 100%",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
} as const;

function HeroTitle({
  prefersReducedMotion,
  lineDelay,
  instant,
  isDesktop,
  entryReady,
}: {
  prefersReducedMotion: boolean | null;
  lineDelay: number;
  instant: { duration: number } | undefined;
  isDesktop: boolean;
  entryReady: boolean;
}) {
  const reduced = Boolean(prefersReducedMotion);
  const [gradientSettled, setGradientSettled] = useState(reduced);

  const sweepDelay = reduced ? 0 : lineDelay + 0.2;
  const sweepDuration = reduced ? 0 : 2;

  const lineOneTransition = {
    duration: 0.9,
    ease: easeOut,
    delay: lineDelay,
    ...instant,
  };

  const lineTwoTransition = {
    duration: 0.9,
    ease: easeOut,
    delay: reduced ? 0 : lineDelay + 0.14,
    ...instant,
  };

  const sweepTransition = {
    duration: sweepDuration,
    ease: easeOut,
    delay: sweepDelay,
  };

  const showSweep = entryReady && !reduced && !gradientSettled;

  const lineThreeTransition = {
    duration: 0.9,
    ease: easeOut,
    delay: reduced ? 0 : lineDelay + 0.26,
    ...instant,
  };

  return (
    <h1 className="max-w-3xl text-[48px] font-bold leading-[1.02] tracking-[-0.04em] sm:text-[64px] lg:text-[96px]">
      <motion.span
        className="block"
        variants={lineVariants}
        transition={lineOneTransition}
      >
        <motion.span
          className={gradientSettled ? "text-white" : "inline-block"}
          style={showSweep ? titleSweepStyle : undefined}
          animate={
            showSweep
              ? { backgroundPosition: ["120% 0", "-20% 0"] }
              : undefined
          }
          transition={sweepTransition}
        >
          Build digital
        </motion.span>
      </motion.span>

      <motion.span
        className="block"
        variants={lineVariants}
        transition={lineTwoTransition}
      >
        <motion.span
          className={gradientSettled ? "text-white" : "inline-block"}
          style={showSweep ? titleSweepStyle : undefined}
          animate={
            showSweep
              ? { backgroundPosition: ["120% 0", "-20% 0"] }
              : undefined
          }
          transition={sweepTransition}
        >
          systems
        </motion.span>
      </motion.span>

      <motion.span
        className="block"
        variants={lineVariants}
        transition={lineThreeTransition}
      >
        {showSweep ? (
          <motion.span
            className="inline-block"
            style={titleSweepStyle}
            animate={{ backgroundPosition: ["120% 0", "-20% 0"] }}
            transition={sweepTransition}
            onAnimationComplete={() => setGradientSettled(true)}
          >
            with impact.
          </motion.span>
        ) : (
          <span className="bg-gradient-to-r from-[#e0f2fe] via-[#56C7FF] to-[#0ea5e9] bg-clip-text text-transparent">
            with{" "}
            <MagneticImpact isDesktop={isDesktop} reduced={reduced} />
            .
          </span>
        )}
      </motion.span>
    </h1>
  );
}

export function HomeHero({ introComplete = true }: { introComplete?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mouseAuraX = useMotionValue(-500);
  const mouseAuraY = useMotionValue(-500);
  const auraX = useSpring(mouseAuraX, { stiffness: 50, damping: 18, mass: 0.5 });
  const auraY = useSpring(mouseAuraY, { stiffness: 50, damping: 18, mass: 0.5 });

  const parallaxX = useMotionValue(0);
  const parallaxY = useMotionValue(0);
  const springX = useSpring(parallaxX, { stiffness: 90, damping: 22, mass: 0.4 });
  const springY = useSpring(parallaxY, { stiffness: 90, damping: 22, mass: 0.4 });

  const enableParallax = isDesktop && !prefersReducedMotion;
  const enableFloat = !prefersReducedMotion;
  const entryReady = introComplete || Boolean(prefersReducedMotion);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const handleMouseMove = useCallback(
    (event: React.MouseEvent<HTMLElement>) => {
      if (enableParallax && sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        parallaxX.set(x * 18);
        parallaxY.set(y * 14);
      }
      if (isDesktop && wrapperRef.current) {
        const wr = wrapperRef.current.getBoundingClientRect();
        mouseAuraX.set(event.clientX - wr.left);
        mouseAuraY.set(event.clientY - wr.top);
      }
    },
    [enableParallax, parallaxX, parallaxY, isDesktop, mouseAuraX, mouseAuraY],
  );

  const handleMouseLeave = useCallback(() => {
    parallaxX.set(0);
    parallaxY.set(0);
    mouseAuraX.set(-500);
    mouseAuraY.set(-500);
  }, [parallaxX, parallaxY, mouseAuraX, mouseAuraY]);

  const instant = prefersReducedMotion
    ? { duration: 0 }
    : undefined;

  const stagger = prefersReducedMotion ? 0 : 0.18;
  const lineDelay = prefersReducedMotion ? 0 : 0.28;

  return (
    <div ref={wrapperRef} className="relative overflow-hidden" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
      <motion.div
        className="pointer-events-none absolute inset-0"
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        {/* Base stage — deep midnight */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #020408 0%, #050b12 25%, #0a1525 55%, #050b12 85%, #020408 100%)' }} />

        {/* Key light — cool cyan, upper-left */}
        <div className="absolute -left-[10%] -top-[6%] h-[550px] w-[550px] rounded-full opacity-[0.13] blur-[140px] lg:h-[850px] lg:w-[850px] lg:blur-[180px]" style={{ background: 'radial-gradient(circle, #0ea5e9 0%, #0284c7 30%, transparent 65%)' }} />

        {/* Fill light — warm amber, lower-right */}
        <div className="absolute -bottom-[6%] -right-[8%] h-[450px] w-[450px] rounded-full opacity-[0.09] blur-[120px] lg:h-[700px] lg:w-[700px] lg:blur-[160px]" style={{ background: 'radial-gradient(circle, #f97316 0%, #ea580c 30%, transparent 65%)' }} />

        {/* Rim light — orange accent, top-right */}
        <div className="absolute -right-[4%] -top-[10%] h-[320px] w-[320px] rounded-full opacity-[0.06] blur-[100px] lg:h-[450px] lg:w-[450px] lg:blur-[130px]" style={{ background: 'radial-gradient(circle, #fb923c 0%, transparent 60%)' }} />

        {/* Large cinematic bokeh orbs — deep behind lens */}
        <div className="absolute right-[5%] top-[15%] h-[320px] w-[320px] rounded-full opacity-[0.045] blur-[110px] lg:h-[520px] lg:w-[520px] lg:blur-[140px]" style={{ background: 'radial-gradient(circle, #00d4ff 0%, transparent 55%)' }} />
        <div className="absolute bottom-[10%] right-[15%] h-[280px] w-[280px] rounded-full opacity-[0.04] blur-[100px] lg:h-[440px] lg:w-[440px] lg:blur-[120px]" style={{ background: 'radial-gradient(circle, #ff6b35 0%, transparent 55%)' }} />
        <div className="absolute right-[25%] top-[40%] h-[240px] w-[240px] rounded-full opacity-[0.03] blur-[90px] lg:h-[380px] lg:w-[380px] lg:blur-[110px]" style={{ background: 'radial-gradient(circle, #0ea5e9 0%, transparent 50%)' }} />

        {/* Cinematic vignette — stronger corners */}
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 45%, transparent 15%, rgba(2,4,8,0.45) 50%, rgba(2,4,8,0.9) 100%)' }} />

        {/* Mid-scene haze — between text and visual */}
        <div className="absolute inset-0 opacity-[0.05]" style={{ background: 'radial-gradient(ellipse 90% 50% at 42% 50%, rgba(14,165,233,0.4) 0%, transparent 50%)' }} />

        {/* Film grain */}
        <div className="absolute inset-0 opacity-[0.015] [background-image:radial-gradient(circle_at_center,rgba(255,255,255,0.7)_0.5px,transparent_0.6px)] [background-size:3px_3px]" />
      </motion.div>

      {/* Reflective floor plane */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 hidden h-[30%] overflow-hidden lg:block"
        aria-hidden="true"
        style={{ perspective: '600px' }}
      >
        <div
          className="h-full w-full origin-bottom opacity-[0.04]"
          style={{
            transform: 'rotateX(70deg)',
            backgroundImage:
              'linear-gradient(rgba(14,165,233,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(14,165,233,0.25) 1px, transparent 1px)',
            backgroundSize: '60px 35px',
          }}
        />
        {/* Floor light catch */}
        <div className="absolute bottom-0 left-[10%] h-[60%] w-[35%] rounded-full bg-[#0ea5e9]/[0.03] blur-[60px]" />
        <div className="absolute bottom-0 right-[10%] h-[50%] w-[30%] rounded-full bg-[#f97316]/[0.025] blur-[50px]" />
      </div>

      {/* Dust particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {[
          { x: '10%', y: '15%', s: 2.5, d: 7, c: '#0ea5e9' },
          { x: '86%', y: '8%', s: 1.5, d: 9.5, c: '#f97316' },
          { x: '40%', y: '76%', s: 2, d: 5.5, c: '#0ea5e9' },
          { x: '72%', y: '48%', s: 1.5, d: 8, c: 'rgba(255,255,255,0.65)' },
          { x: '22%', y: '42%', s: 1, d: 10.5, c: 'rgba(255,255,255,0.55)' },
          { x: '92%', y: '62%', s: 2, d: 6, c: '#0ea5e9' },
          { x: '5%', y: '58%', s: 1, d: 11, c: '#f97316' },
          { x: '55%', y: '20%', s: 1.5, d: 7.5, c: 'rgba(255,255,255,0.55)' },
          { x: '33%', y: '88%', s: 1.5, d: 6.5, c: 'rgba(255,255,255,0.45)' },
          { x: '78%', y: '28%', s: 1, d: 8.5, c: '#0ea5e9' },
          { x: '63%', y: '66%', s: 1.5, d: 9, c: '#f97316' },
          { x: '16%', y: '72%', s: 1, d: 12, c: 'rgba(255,255,255,0.45)' },
        ].map((p, i) => (
          <div
            key={i}
            className="absolute animate-pulse rounded-full"
            style={{
              left: p.x,
              top: p.y,
              width: p.s,
              height: p.s,
              backgroundColor: p.c,
              opacity: 0.14,
              animationDuration: `${p.d}s`,
              animationDelay: `${i * 0.6}s`,
            }}
          />
        ))}
      </div>

      {/* Bottom fog */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-44 bg-gradient-to-t from-[#020408]/60 via-[#050b12]/20 to-transparent" />

      {/* Hero studio photo — cinematic full-bleed background */}
      <div
        className="pointer-events-none absolute inset-0 z-[2]"
        aria-hidden="true"
        style={{
          backgroundImage: "url('/hero-studio.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: '58% center',
          backgroundRepeat: 'no-repeat',
        }}
      />
      {/* Left-to-right dark gradient — protects headline readability */}
      <div className="pointer-events-none absolute inset-0 z-[2]" style={{ background: 'linear-gradient(to right, #020408 5%, rgba(2,4,8,0.92) 18%, rgba(2,4,8,0.65) 32%, rgba(2,4,8,0.25) 50%, transparent 68%)' }} />
      {/* Edge vignette — soft fade on all sides */}
      <div className="pointer-events-none absolute inset-0 z-[2]" style={{ background: 'radial-gradient(ellipse 80% 70% at 55% 48%, transparent 30%, rgba(2,4,8,0.55) 65%, rgba(2,4,8,0.9) 100%)' }} />
      {/* Bottom fade — blends into next section */}
      <div className="pointer-events-none absolute inset-0 z-[2]" style={{ background: 'linear-gradient(to top, #020408 0%, rgba(2,4,8,0.5) 12%, transparent 28%)' }} />
      {/* Top edge fade */}
      <div className="pointer-events-none absolute inset-0 z-[2]" style={{ background: 'linear-gradient(to bottom, rgba(2,4,8,0.5) 0%, transparent 15%)' }} />

      {/* Mouse-follow aura */}
      {isDesktop && !prefersReducedMotion && (
        <motion.div
          className="pointer-events-none absolute z-[1] h-[350px] w-[350px] rounded-full"
          style={{
            left: auraX,
            top: auraY,
            x: '-50%',
            y: '-50%',
            background: 'radial-gradient(circle, rgba(14,165,233,0.07) 0%, transparent 70%)',
          }}
          aria-hidden="true"
        />
      )}

      <section
        ref={sectionRef}
        className="relative z-[3] mx-auto flex w-full max-w-[1320px] items-center px-5 pt-16 pb-16 md:px-6 md:pt-20 md:pb-20 lg:pt-28 lg:pb-28"
      >
      <motion.div
        className="relative z-10 w-full max-w-[620px]"
        initial="hidden"
        animate={entryReady ? "visible" : "hidden"}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: stagger,
              delayChildren: prefersReducedMotion ? 0 : 0.05,
            },
          },
        }}
      >
        <motion.div
          variants={labelVariants}
          transition={{ duration: 0.75, ease: easeOut, ...instant }}
          className="mb-6 flex flex-wrap items-center gap-2.5"
        >
          <span className="rounded-full border border-white/10 bg-[#06131a]/60 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8de0ff] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_8px_24px_rgba(86,199,255,0.08)] backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:border-[#56C7FF]/22 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_12px_28px_rgba(86,199,255,0.14)]">
            DIGITAL SYSTEMS
          </span>
          <span className="rounded-full border border-white/10 bg-[#1a0b04]/60 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#ff8a3d] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_8px_24px_rgba(255,101,0,0.08)] backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:border-[#f97316]/22 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_12px_28px_rgba(255,101,0,0.14)]">
            AUDIOVISUAL
          </span>
        </motion.div>

        <HeroTitle
          prefersReducedMotion={prefersReducedMotion}
          lineDelay={lineDelay}
          instant={instant}
          isDesktop={isDesktop}
          entryReady={entryReady}
        />

        <motion.p
          variants={fadeUpVariants}
          transition={{
            duration: 0.85,
            ease: easeOut,
            delay: prefersReducedMotion ? 0 : 0.56,
            ...instant,
          }}
          className="mt-6 max-w-[55ch] text-[17px] leading-[1.7] text-white/50"
        >
          Numixor engineers B2B platforms and produces brand films for companies
          that refuse to look ordinary.
        </motion.p>

        <motion.div
          variants={fadeUpVariants}
          transition={{
            duration: 0.85,
            ease: easeOut,
            delay: prefersReducedMotion ? 0 : 0.72,
            ...instant,
          }}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <motion.a
            href="#services"
            variants={exploreButtonVariants}
            initial="rest"
            whileHover={prefersReducedMotion ? undefined : "hover"}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            transition={{ type: "spring", stiffness: 420, damping: 26 }}
            className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full border border-white/[0.15] bg-white/[0.06] px-7 py-3.5 text-sm font-bold text-white shadow-[0_0_28px_rgba(14,165,233,0.18),0_4px_20px_rgba(0,0,0,0.2)] backdrop-blur-md transition-all hover:border-white/[0.22] hover:shadow-[0_0_36px_rgba(14,165,233,0.28),0_4px_24px_rgba(0,0,0,0.25)]"
          >
            <span className="pointer-events-none absolute inset-0 -translate-x-full rotate-[20deg] bg-gradient-to-r from-transparent via-white/[0.12] to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
            <span className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_1px_0_rgba(255,255,255,0.1),inset_0_0_16px_rgba(14,165,233,0.08)]" />
            <span className="relative">Start a Project</span>
            <motion.span className="relative" aria-hidden="true" variants={exploreArrowVariants}>
              →
            </motion.span>
          </motion.a>

          <motion.a
            href="/products"
            variants={productsButtonVariants}
            initial="rest"
            whileHover={prefersReducedMotion ? undefined : "hover"}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            transition={{ type: "spring", stiffness: 420, damping: 26 }}
            className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-white/[0.12] bg-white/[0.04] px-6 py-3.5 text-sm font-bold text-white/80 shadow-[0_2px_12px_rgba(0,0,0,0.15)] backdrop-blur-sm transition-all hover:border-white/[0.2] hover:bg-white/[0.06] hover:text-white hover:shadow-[0_2px_16px_rgba(0,0,0,0.2),0_0_20px_rgba(255,255,255,0.03)]"
          >
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-white/25 bg-white/[0.06] transition-all duration-300 group-hover:scale-115 group-hover:border-white/35 group-hover:bg-white/[0.1]">
              <span className="ml-[2px] h-0 w-0 border-y-[4px] border-l-[6px] border-y-transparent border-l-white/85" />
            </span>
            <span className="transition-transform duration-300 group-hover:translate-x-0.5">Play Reel</span>
          </motion.a>
        </motion.div>
      </motion.div>

    </section>

      {/* ── Service Rail / Control Dock — full-width structural strip ── */}
      <motion.div
        className="relative z-[3] w-full"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7, ease: easeOut }}
      >
        {/* Gradient top border — full width */}
        <div className="pointer-events-none absolute left-0 right-0 top-0 h-[1px]" style={{ background: 'linear-gradient(90deg, transparent 5%, rgba(14,165,233,0.35) 25%, rgba(14,165,233,0.5) 40%, rgba(249,115,22,0.4) 60%, rgba(249,115,22,0.3) 75%, transparent 95%)' }} />

        <div className="relative bg-[#060e16]/70 px-5 py-5 text-center backdrop-blur-xl sm:px-8 sm:py-6">
          <div className="relative mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-3 sm:gap-4">
            <span className="inline-flex min-w-[180px] items-center justify-center gap-2 rounded-full border border-[#0ea5e9]/20 bg-[#0ea5e9]/[0.08] px-5 py-2.5 text-xs font-semibold text-[#7dd3fc] transition duration-300 hover:border-[#0ea5e9]/35 hover:bg-[#0ea5e9]/[0.14] hover:shadow-[0_0_16px_rgba(14,165,233,0.15)] sm:min-w-[220px] sm:px-6 sm:py-3 sm:text-sm">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /></svg>
              Digital Products
            </span>
            <span className="inline-flex min-w-[180px] items-center justify-center gap-2 rounded-full border border-[#f97316]/20 bg-[#f97316]/[0.07] px-5 py-2.5 text-xs font-semibold text-[#fdba74] transition duration-300 hover:border-[#f97316]/35 hover:bg-[#f97316]/[0.14] hover:shadow-[0_0_16px_rgba(249,115,22,0.15)] sm:min-w-[220px] sm:px-6 sm:py-3 sm:text-sm">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 6.5h14v11H5v-11Z" /><path d="m10 9 5 3-5 3V9Z" /></svg>
              Audiovisual
            </span>
            <span className="inline-flex min-w-[180px] items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 text-xs font-semibold text-white/55 transition duration-300 hover:border-white/18 hover:bg-white/[0.08] hover:shadow-[0_0_16px_rgba(255,255,255,0.06)] sm:min-w-[220px] sm:px-6 sm:py-3 sm:text-sm">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19V5" /><path d="M4 19h16" /><path d="M8 15v-4" /><path d="M12 15V8" /><path d="M16 15v-6" /></svg>
              Performance
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
