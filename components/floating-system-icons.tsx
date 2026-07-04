"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useRef, useState, type PointerEvent } from "react";

type IconKind = "dashboard" | "mobile" | "web";

type SystemIcon = {
  kind: IconKind;
  label: string;
  sizeClass: string;
  baseRotateX: number;
  baseRotateY: number;
  baseRotateZ: number;
  floatY: number;
  duration: number;
  delay: number;
  focus?: boolean;
};

const systemIcons: SystemIcon[] = [
  {
    kind: "dashboard",
    label: "Dashboard",
    sizeClass: "h-[76px] w-[76px] sm:h-[106px] sm:w-[106px] lg:h-[136px] lg:w-[136px]",
    baseRotateX: 6,
    baseRotateY: 14,
    baseRotateZ: -5,
    floatY: -7,
    duration: 5.5,
    delay: 0.18,
  },
  {
    kind: "mobile",
    label: "Mobile",
    sizeClass: "h-[88px] w-[88px] sm:h-[122px] sm:w-[122px] lg:h-[156px] lg:w-[156px]",
    baseRotateX: -5,
    baseRotateY: -2,
    baseRotateZ: 1,
    floatY: -10,
    duration: 6.5,
    delay: 0,
    focus: true,
  },
  {
    kind: "web",
    label: "Web",
    sizeClass: "h-[76px] w-[76px] sm:h-[106px] sm:w-[106px] lg:h-[136px] lg:w-[136px]",
    baseRotateX: 6,
    baseRotateY: -14,
    baseRotateZ: 5,
    floatY: -6,
    duration: 5.8,
    delay: 0.28,
  },
];

function SystemGlyph({ kind }: { kind: IconKind }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.8,
  };

  return (
    <svg aria-hidden="true" className="h-[48%] w-[48%]" viewBox="0 0 24 24">
      {kind === "dashboard" && (
        <>
          <path {...common} d="M4 5h16v14H4z" />
          <path {...common} d="M4 10h16" />
          <path {...common} d="M8 16v-3" />
          <path {...common} d="M12 16v-5" />
          <path {...common} d="M16 16v-2" />
        </>
      )}
      {kind === "mobile" && (
        <>
          <path {...common} d="M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
          <path {...common} d="M10 7h4" />
          <path {...common} d="M9 11h6" />
          <path {...common} d="M10 15h4" />
          <path {...common} d="M11 18h2" />
        </>
      )}
      {kind === "web" && (
        <>
          <path {...common} d="M4 5h16v12H4z" />
          <path {...common} d="M8 21h8" />
          <path {...common} d="M12 17v4" />
          <path {...common} d="M4 9h16" />
          <path {...common} d="M8 13h3" />
          <path {...common} d="M14 13h2" />
        </>
      )}
    </svg>
  );
}

function ThreeDAppIcon({
  icon,
  index,
  mouseX,
  mouseY,
  scrollLift,
  cursorEnabled,
  reducedMotion,
}: {
  icon: SystemIcon;
  index: number;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
  scrollLift: MotionValue<number>;
  cursorEnabled: boolean;
  reducedMotion: boolean;
}) {
  const factor = icon.focus ? 1 : 0.72;
  const rotateX = useTransform(mouseY, (value) =>
    cursorEnabled ? icon.baseRotateX + value * -4 * factor : icon.baseRotateX,
  );
  const rotateY = useTransform(mouseX, (value) =>
    cursorEnabled ? icon.baseRotateY + value * 6 * factor : icon.baseRotateY,
  );
  const driftY = useTransform(scrollLift, (value) => {
    if (reducedMotion) return 0;
    if (index === 0) return value * -0.65;
    if (index === 1) return value;
    return value * -0.55;
  });

  return (
    <motion.div
      className={`relative flex flex-col items-center ${index === 1 ? "-mt-8" : "mt-4"}`}
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 28, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: icon.delay, ease: [0.16, 1, 0.3, 1] }}
      style={{ y: driftY }}
    >
      <motion.div
        className="relative will-change-transform"
        animate={
          reducedMotion
            ? undefined
            : {
                y: [0, icon.floatY, 0],
                rotateZ: [0, icon.focus ? 1.1 : -1.2, 0],
              }
        }
        transition={{
          duration: icon.duration,
          delay: icon.delay,
          ease: "easeInOut",
          repeat: Infinity,
        }}
      >
        <motion.div
          className="group relative [perspective:900px]"
          whileHover={
            reducedMotion
              ? undefined
              : {
                  y: -6,
                  scale: icon.focus ? 1.045 : 1.035,
                }
          }
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            className={`relative ${icon.sizeClass} [transform-style:preserve-3d]`}
            style={{
              rotateX,
              rotateY,
              rotateZ: icon.baseRotateZ,
            }}
          >
            <div
              className={`absolute left-1/2 top-[108%] h-4 w-[78%] -translate-x-1/2 rounded-full blur-xl ${
                icon.focus ? "bg-orange-400/32" : "bg-orange-500/22"
              } [transform:translateZ(-42px)]`}
            />
            <div
              className={`absolute inset-[-9%] rounded-[1.8rem] blur-2xl ${
                icon.focus ? "bg-orange-500/20" : "bg-orange-500/13"
              } [transform:translateZ(-38px)]`}
            />
            <div className="absolute inset-0 rounded-[1.65rem] border border-black/80 bg-[#0d0d0b] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] [transform:translate3d(14px,14px,-34px)]" />
            <div className="absolute inset-0 rounded-[1.6rem] border border-black/70 bg-[#14120f] shadow-[inset_0_-1px_0_rgba(249,115,22,0.08)] [transform:translate3d(9px,9px,-24px)]" />
            <div className="absolute inset-0 rounded-[1.55rem] border border-orange-400/30 bg-[linear-gradient(145deg,#25170e,#100f0d_58%,#090807)] shadow-[0_0_24px_rgba(249,115,22,0.10)] [transform:translate3d(4px,4px,-12px)]" />
            <div
              className={`absolute inset-0 rounded-[1.5rem] border bg-[linear-gradient(145deg,#1c1c19_0%,#060606_58%,#1a0f08_100%)] transition duration-300 [backface-visibility:hidden] [transform:translateZ(0)] ${
                icon.focus
                  ? "border-orange-200/24 shadow-[0_22px_58px_rgba(0,0,0,0.44),0_0_48px_rgba(249,115,22,0.24),inset_0_1px_0_rgba(255,255,255,0.13),inset_0_-18px_34px_rgba(249,115,22,0.08)] group-hover:border-orange-200/38 group-hover:shadow-[0_28px_70px_rgba(0,0,0,0.48),0_0_62px_rgba(249,115,22,0.30),inset_0_1px_0_rgba(255,255,255,0.15),inset_0_-20px_38px_rgba(249,115,22,0.10)]"
                  : "border-white/[0.12] shadow-[0_20px_52px_rgba(0,0,0,0.42),0_0_34px_rgba(249,115,22,0.18),inset_0_1px_0_rgba(255,255,255,0.11),inset_0_-14px_28px_rgba(249,115,22,0.06)] group-hover:border-orange-200/30 group-hover:shadow-[0_24px_62px_rgba(0,0,0,0.46),0_0_48px_rgba(249,115,22,0.24),inset_0_1px_0_rgba(255,255,255,0.13),inset_0_-16px_32px_rgba(249,115,22,0.08)]"
              }`}
            />
            <div className="pointer-events-none absolute inset-[1px] rounded-[1.45rem] bg-[linear-gradient(135deg,rgba(255,255,255,0.22),transparent_34%,rgba(251,146,60,0.12)_74%,transparent)] [transform:translateZ(8px)]" />
            <div className="pointer-events-none absolute inset-y-3 right-2 w-px rounded-full bg-gradient-to-b from-transparent via-orange-200/35 to-transparent [transform:translateZ(18px)]" />
            <div className="absolute inset-0 flex items-center justify-center text-orange-100 drop-shadow-[0_0_22px_rgba(251,146,60,0.42)] [transform:translateZ(32px)]">
              <SystemGlyph kind={icon.kind} />
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
      <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-orange-100/62 sm:text-xs">
        {icon.label}
      </p>
    </motion.div>
  );
}

export function FloatingSystemIcons() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const [cursorEnabled] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches,
  );
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 80, damping: 22, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 80, damping: 22, mass: 0.5 });
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const scrollLift = useTransform(scrollYProgress, [0, 1], [-8, 14]);

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (!cursorEnabled || reducedMotion) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    mouseX.set((x - 0.5) * 2);
    mouseY.set((y - 0.5) * 2);
  }

  function handlePointerLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <section
      ref={sectionRef}
      aria-hidden="true"
      className="relative mx-auto flex h-[180px] w-full max-w-[1320px] items-center justify-center px-5 md:h-[230px] md:px-6 lg:h-[280px]"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-44 w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.16),rgba(245,158,11,0.06)_42%,transparent_72%)] blur-2xl" />
      <motion.svg
        className="pointer-events-none absolute left-1/2 top-1/2 hidden h-28 w-[500px] -translate-x-1/2 -translate-y-1/2 text-orange-300/60 sm:block lg:w-[610px]"
        viewBox="0 0 560 112"
        fill="none"
        initial={reducedMotion ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
      >
        <defs>
          <linearGradient id="systems-bridge-line" x1="0" x2="560" y1="56" y2="56">
            <stop stopColor="currentColor" stopOpacity="0" />
            <stop offset="0.48" stopColor="currentColor" stopOpacity="0.7" />
            <stop offset="0.5" stopColor="currentColor" stopOpacity="1" />
            <stop offset="0.52" stopColor="currentColor" stopOpacity="0.7" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d="M54 72 C168 18 392 18 506 72"
          stroke="url(#systems-bridge-line)"
          strokeWidth="1.35"
          initial={reducedMotion ? false : { pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        />
        {[54, 280, 506].map((cx) => (
          <circle key={cx} cx={cx} cy="72" r={cx === 280 ? "4" : "3.2"} fill="currentColor" opacity={cx === 280 ? "0.72" : "0.52"} />
        ))}
      </motion.svg>
      <div className="relative z-10 flex w-full max-w-[390px] items-center justify-center gap-2 sm:max-w-[560px] sm:gap-8 lg:max-w-[680px] lg:gap-12">
        {systemIcons.map((icon, index) => (
          <ThreeDAppIcon
            key={icon.kind}
            icon={icon}
            index={index}
            mouseX={smoothX}
            mouseY={smoothY}
            scrollLift={scrollLift}
            cursorEnabled={cursorEnabled}
            reducedMotion={Boolean(reducedMotion)}
          />
        ))}
      </div>
    </section>
  );
}
