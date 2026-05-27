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
        className="relative mx-auto grid w-full max-w-[1320px] items-center gap-6 px-5 pt-16 pb-3 md:px-6 md:pt-20 md:pb-4 lg:grid-cols-[0.85fr_1.15fr] lg:gap-4 lg:pt-28 lg:pb-5"
      >
      <motion.div
        className="relative z-10"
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

      <motion.div
        data-hero-visual
        className="relative flex min-h-[340px] items-center justify-center lg:-mr-8 lg:min-h-[580px] lg:justify-end"
        style={
          enableParallax
            ? { x: springX, y: springY }
            : undefined
        }
        initial="hidden"
        animate={entryReady ? "visible" : "hidden"}
        variants={visualVariants}
        transition={{ duration: 1, ease: easeOut, delay: prefersReducedMotion ? 0 : 0.55, ...instant }}
      >
        <motion.div
          className="relative w-full max-w-[580px] lg:max-w-[720px]"
          animate={
            entryReady && enableFloat
              ? { y: [0, -10, 0], scale: [1, 1.012, 1] }
              : undefined
          }
          transition={
            enableFloat
              ? {
                  duration: 7,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
              : undefined
          }
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94, y: 30 }}
            animate={entryReady ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.94, y: 30 }}
            transition={{
              duration: 1,
              ease: easeOut,
              delay: prefersReducedMotion ? 0 : 0.65,
              ...instant,
            }}
            className="relative"
          >
            {/* Ambient glows — visual emits light */}
            <div className="pointer-events-none absolute -left-20 -top-20 h-[380px] w-[380px] rounded-full bg-[#0ea5e9]/[0.12] blur-[130px] lg:h-[500px] lg:w-[500px]" />
            <div className="pointer-events-none absolute -bottom-16 -right-16 h-[340px] w-[340px] rounded-full bg-[#f97316]/[0.1] blur-[110px] lg:h-[420px] lg:w-[420px]" />
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0ea5e9]/[0.06] blur-[90px] lg:h-[340px] lg:w-[340px]" />

            {/* ── Central Anamorphic Lens ── */}
            <div className="relative z-10 mx-auto h-[260px] w-[260px] sm:h-[320px] sm:w-[320px] lg:h-[400px] lg:w-[400px]">
              {/* Outer gunmetal housing */}
              <div className="absolute inset-0 rounded-full border-[6px] shadow-[0_0_90px_rgba(0,0,0,0.75),inset_0_2px_0_rgba(255,255,255,0.06)]" style={{ borderColor: '#1c2834', background: 'linear-gradient(145deg, #121e2a 0%, #0a1018 35%, #060c14 100%)' }}>
                {/* Orange rim light — right/bottom */}
                <div className="absolute -right-2 top-[10%] h-[80%] w-[10px] rounded-full bg-gradient-to-b from-transparent via-[#f97316]/55 to-transparent blur-[5px]" />
                <div className="absolute -bottom-2 left-[18%] h-[10px] w-[64%] rounded-full bg-gradient-to-r from-transparent via-[#f97316]/35 to-transparent blur-[4px]" />
                {/* Cyan rim light — left/top */}
                <div className="absolute -left-2 top-[6%] h-[84%] w-[10px] rounded-full bg-gradient-to-b from-transparent via-[#0ea5e9]/50 to-transparent blur-[5px]" />
                <div className="absolute -top-2 left-[12%] h-[10px] w-[70%] rounded-full bg-gradient-to-r from-transparent via-[#0ea5e9]/30 to-transparent blur-[4px]" />

                {/* Second ring — concentric, clearer */}
                <div className="absolute inset-[4%] rounded-full border-[3px] border-[#182838] bg-gradient-to-br from-[#0c1a28] to-[#060c14] shadow-[inset_0_3px_10px_rgba(0,0,0,0.5)]">
                  {/* Third ring */}
                  <div className="absolute inset-[3%] rounded-full border-[1.5px] border-white/[0.05]" />

                  {/* Inner glass barrel */}
                  <div className="absolute inset-[7%] rounded-full bg-gradient-to-br from-[#091820] to-[#030a10] shadow-[inset_0_8px_28px_rgba(0,0,0,0.75)]">
                    {/* Iris ring — brighter */}
                    <div className="absolute inset-[5%] rounded-full border-[2px] border-[#0ea5e9]/25 bg-gradient-to-br from-[#0ea5e9]/[0.06] to-transparent" />

                    {/* Deep glass core */}
                    <div className="absolute inset-[12%] rounded-full bg-gradient-to-br from-[#0e2235] via-[#071420] to-[#040a12] shadow-[inset_0_4px_18px_rgba(0,0,0,0.6)]">
                      {/* Inner refraction — dual ring */}
                      <div className="absolute inset-[10%] rounded-full border border-[#0ea5e9]/12 shadow-[inset_0_0_24px_rgba(14,165,233,0.1)]" />
                      <div className="absolute inset-[18%] rounded-full border border-[#0ea5e9]/[0.06]" />

                      {/* Central bloom — larger, breathing, 60-80px halo bleed */}
                      <motion.div
                        className="absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0ea5e9]/75 shadow-[0_0_24px_rgba(14,165,233,0.7),0_0_60px_rgba(14,165,233,0.4),0_0_100px_rgba(14,165,233,0.15)] lg:h-12 lg:w-12"
                        animate={enableFloat ? { scale: [1, 1.3, 1], opacity: [0.75, 1, 0.75] } : undefined}
                        transition={enableFloat ? { duration: 5, repeat: Infinity, ease: "easeInOut" } : undefined}
                      />
                      {/* Soft halo bleed around center */}
                      <div className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0ea5e9]/20 blur-[20px] lg:h-20 lg:w-20 lg:blur-[25px]" />

                      {/* Anamorphic horizontal flare */}
                      <div className="absolute left-0 top-1/2 h-[3px] w-full -translate-y-1/2 bg-gradient-to-r from-transparent via-[#0ea5e9]/35 to-transparent" />
                      <div className="absolute left-[3%] top-1/2 h-[1.5px] w-[94%] -translate-y-1/2 bg-gradient-to-r from-transparent via-white/18 to-transparent blur-[1px]" />

                      {/* Cross-flare — vertical */}
                      <div className="absolute left-1/2 top-0 h-full w-[2px] -translate-x-1/2 bg-gradient-to-b from-transparent via-[#0ea5e9]/18 to-transparent" />

                      {/* Sharp specular streak — top-left quadrant, studio key light catch */}
                      <div className="absolute left-[12%] top-[8%] h-14 w-5 rotate-[-32deg] rounded-full bg-white/[0.12] blur-[4px] lg:h-20 lg:w-7" />
                      <div className="absolute left-[18%] top-[12%] h-8 w-2 rotate-[-32deg] rounded-full bg-white/[0.2] blur-[2px] lg:h-12 lg:w-3" />

                      {/* Secondary glass reflections */}
                      <div className="absolute bottom-[10%] right-[12%] h-8 w-3 rotate-[40deg] rounded-full bg-[#f97316]/[0.14] blur-[2px] lg:h-12 lg:w-4" />
                      <div className="absolute left-[36%] top-[18%] h-3 w-3 rounded-full bg-white/[0.1] blur-[1px]" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Outer glow halo — breathing, stronger */}
              <motion.div
                className="pointer-events-none absolute -inset-10 rounded-full blur-[30px] lg:-inset-14 lg:blur-[40px]"
                style={{ background: 'radial-gradient(circle, rgba(14,165,233,0.08) 0%, rgba(14,165,233,0.03) 40%, rgba(249,115,22,0.02) 60%, transparent 75%)' }}
                animate={enableFloat ? { opacity: [1, 0.5, 1] } : undefined}
                transition={enableFloat ? { duration: 5, repeat: Infinity, ease: "easeInOut" } : undefined}
              />
            </div>

            {/* ── Agency Artifact Cards — RIGHT side only (3 cards) ── */}

            {/* 1. Product UI — top-right */}
            <div className="absolute -right-1 top-[2%] z-20 w-[155px] overflow-hidden rounded-xl border border-white/[0.09] bg-[#0a1520]/85 p-3 shadow-[0_20px_50px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-md sm:w-[175px] lg:-right-10 lg:top-[5%] lg:w-[210px] lg:p-3.5" style={{ transform: 'perspective(800px) rotateY(-4deg) rotateX(-1deg)' }}>
              {/* Edge lighting */}
              <div className="pointer-events-none absolute inset-y-0 left-0 w-[1.5px] bg-gradient-to-b from-transparent via-[#0ea5e9]/[0.15] to-transparent" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-[1.5px] bg-gradient-to-b from-transparent via-[#f97316]/[0.12] to-transparent" />
              <div className="mb-2.5 flex items-center gap-2">
                <div className="h-2.5 w-2.5 rounded bg-[#0ea5e9] shadow-[0_0_6px_rgba(14,165,233,0.5)]" />
                <span className="text-[9px] font-semibold uppercase tracking-wider text-white/50">Product UI</span>
              </div>
              <div className="space-y-2">
                <div className="h-2 w-full rounded bg-white/[0.07]" />
                <div className="h-2 w-[75%] rounded bg-white/[0.05]" />
                <div className="flex gap-2">
                  <div className="h-5 flex-1 rounded bg-[#0ea5e9]/[0.12] shadow-[inset_0_0_6px_rgba(14,165,233,0.1)]" />
                  <div className="h-5 flex-1 rounded bg-white/[0.04]" />
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="h-1.5 w-1.5 rounded-full bg-green-400/60" />
                  <div className="h-1.5 w-10 rounded-full bg-white/[0.06]" />
                </div>
              </div>
            </div>

            {/* 2. Waveform — middle-right */}
            <div className="absolute right-[2%] top-[42%] z-20 w-[160px] overflow-hidden rounded-xl border border-white/[0.09] bg-[#0a1520]/85 p-3 shadow-[0_20px_50px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-md sm:w-[180px] lg:-right-8 lg:top-[40%] lg:w-[215px] lg:p-3.5" style={{ transform: 'perspective(800px) rotateY(-3deg) rotateX(1deg)' }}>
              {/* Edge lighting */}
              <div className="pointer-events-none absolute inset-y-0 left-0 w-[1.5px] bg-gradient-to-b from-transparent via-[#0ea5e9]/[0.15] to-transparent" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-[1.5px] bg-gradient-to-b from-transparent via-[#f97316]/[0.12] to-transparent" />
              <div className="mb-2 flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-[#f97316] shadow-[0_0_6px_rgba(249,115,22,0.5)]" />
                <span className="text-[9px] font-semibold uppercase tracking-wider text-white/50">Waveform</span>
                <span className="ml-auto text-[8px] text-white/30">-3.2dB</span>
              </div>
              <div className="flex h-12 items-center gap-[1.5px] sm:h-14 lg:h-16">
                {[2,5,3,8,4,7,6,9,3,6,4,8,5,7,3,9,6,4,7,5,8,3,6,4,7,5,9,3,6,8].map((h, i) => (
                  <div key={i} className="flex-1 rounded-sm bg-gradient-to-t from-[#f97316]/55 to-[#0ea5e9]/20" style={{ height: `${h * 10}%` }} />
                ))}
              </div>
            </div>

            {/* 3. Color Grade — bottom-right */}
            <div className="absolute bottom-[4%] right-[1%] z-20 w-[150px] overflow-hidden rounded-xl border border-white/[0.09] bg-[#0a1520]/85 p-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-md sm:w-[170px] lg:-right-4 lg:bottom-[7%] lg:w-[200px] lg:p-3" style={{ transform: 'perspective(800px) rotateY(-4deg) rotateX(2deg)' }}>
              {/* Edge lighting */}
              <div className="pointer-events-none absolute inset-y-0 left-0 w-[1.5px] bg-gradient-to-b from-transparent via-[#0ea5e9]/[0.15] to-transparent" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-[1.5px] bg-gradient-to-b from-transparent via-[#f97316]/[0.12] to-transparent" />
              <div className="mb-2 flex items-center gap-2">
                <svg className="h-3 w-3 text-white/50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 2a10 10 0 0 1 0 20" fill="currentColor" opacity="0.15" /></svg>
                <span className="text-[9px] font-semibold uppercase tracking-wider text-white/50">Color Grade</span>
              </div>
              <div className="flex h-4 gap-[2px] overflow-hidden rounded lg:h-5">
                <div className="flex-1 bg-[#0a2830]" />
                <div className="flex-1 bg-[#103840]" />
                <div className="flex-1 bg-[#1a4a4a]" />
                <div className="flex-1 bg-[#3d6050]" />
                <div className="flex-1 bg-[#8a6540]" />
                <div className="flex-1 bg-[#c07030]" />
                <div className="flex-1 bg-[#e08828]" />
                <div className="flex-1 bg-[#f0a840]" />
              </div>
              <div className="mt-1.5 flex h-4 gap-[2px] overflow-hidden rounded lg:h-5">
                <div className="flex-1 bg-[#1a0e05]" />
                <div className="flex-1 bg-[#2d1a0a]" />
                <div className="flex-1 bg-[#4d3820]" />
                <div className="flex-1 bg-[#a87040]" />
                <div className="flex-1 bg-[#d4a060]" />
                <div className="flex-1 bg-[#e8c888]" />
                <div className="flex-1 bg-[#f0ddb0]" />
                <div className="flex-1 bg-[#f8f0e0]" />
              </div>
            </div>

            {/* Floor reflection — catches lens glow */}
            <div className="pointer-events-none absolute -bottom-14 left-[5%] right-[5%] h-24 lg:-bottom-16 lg:h-32">
              <div className="absolute inset-0 rounded-[50%] opacity-[0.06]" style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(14,165,233,0.4) 0%, rgba(249,115,22,0.15) 40%, transparent 70%)', filter: 'blur(16px)' }} />
              <div className="absolute inset-x-[15%] top-0 h-[1px] bg-gradient-to-r from-transparent via-[#0ea5e9]/[0.12] to-transparent" />
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>

      {/* ── Service Rail / Control Dock — full-width structural strip ── */}
      <motion.div
        className="relative w-full"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7, ease: easeOut }}
      >
        {/* Gradient top border — full width */}
        <div className="pointer-events-none absolute left-0 right-0 top-0 h-[1px]" style={{ background: 'linear-gradient(90deg, transparent 5%, rgba(14,165,233,0.35) 25%, rgba(14,165,233,0.5) 40%, rgba(249,115,22,0.4) 60%, rgba(249,115,22,0.3) 75%, transparent 95%)' }} />

        <div className="relative bg-[#060e16]/70 px-5 py-4 text-center backdrop-blur-xl sm:px-8 sm:py-5">
          <p className="relative mb-3 text-[12px] font-medium leading-relaxed text-white/45 sm:mb-3.5 sm:text-[13px]">
            Engineering and filmmaking. One team.
          </p>

          <div className="relative flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0ea5e9]/20 bg-[#0ea5e9]/[0.08] px-3.5 py-1.5 text-[11px] font-semibold text-[#7dd3fc] transition duration-300 hover:border-[#0ea5e9]/35 hover:bg-[#0ea5e9]/[0.14] hover:shadow-[0_0_16px_rgba(14,165,233,0.15)]">
              <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /></svg>
              Digital Products
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f97316]/20 bg-[#f97316]/[0.07] px-3.5 py-1.5 text-[11px] font-semibold text-[#fdba74] transition duration-300 hover:border-[#f97316]/35 hover:bg-[#f97316]/[0.14] hover:shadow-[0_0_16px_rgba(249,115,22,0.15)]">
              <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 6.5h14v11H5v-11Z" /><path d="m10 9 5 3-5 3V9Z" /></svg>
              Audiovisual
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-semibold text-white/55 transition duration-300 hover:border-white/18 hover:bg-white/[0.08] hover:shadow-[0_0_16px_rgba(255,255,255,0.06)]">
              <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19V5" /><path d="M4 19h16" /><path d="M8 15v-4" /><path d="M12 15V8" /><path d="M16 15v-6" /></svg>
              Performance
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
