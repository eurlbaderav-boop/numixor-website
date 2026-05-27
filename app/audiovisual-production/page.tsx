"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Navbar } from "@/components/navbar";
import { Wordmark } from "@/components/wordmark";

const REVEAL_EASE = [0.16, 1, 0.3, 1] as const;
const REVEAL_VIEWPORT = { once: true, amount: 0.15 } as const;

const fadeUpVariants = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const process = [
  ["01", "Discover", "We understand your goals, audience and message."],
  ["02", "Plan", "We craft the concept, script and visual direction."],
  ["03", "Produce", "We shoot with professional equipment and expertise."],
  ["04", "Edit", "We edit, color grade and sound design everything."],
  ["05", "Deliver", "We deliver formats ready for all platforms."],
];

const galleries = [
  {
    count: "01",
    eyebrow: "FEATURED PROJECT",
    title: "Industrial Brand Film",
    description:
      "A cinematic visual campaign showcasing industrial operations, people, and brand identity.",
    mainImage:
      "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1600&q=85",
    thumbnails: [
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85",
    ],
  },
  {
    count: "02",
    eyebrow: "FEATURED PROJECT",
    title: "Corporate Interview Series",
    description:
      "Premium interview production combining clean lighting, storytelling, and brand communication.",
    mainImage:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=85",
    thumbnails: [
      "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=85",
    ],
  },
  {
    count: "03",
    eyebrow: "FEATURED PROJECT",
    title: "Product Video Showcase",
    description:
      "A polished visual presentation designed to highlight product details, quality, and premium aesthetics.",
    mainImage:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1600&q=85",
    thumbnails: [
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=900&q=85",
    ],
  },
];

const workReel = [
  {
    label: "Brand Film",
    icon: "film",
    image: galleries[0].mainImage,
  },
  {
    label: "Industrial",
    icon: "camera",
    image: galleries[0].thumbnails[0],
  },
  {
    label: "Product Video",
    icon: "play",
    image: galleries[2].mainImage,
  },
  {
    label: "Interview",
    icon: "camera",
    image: galleries[1].mainImage,
  },
  {
    label: "Editing",
    icon: "spark",
    image: galleries[1].thumbnails[1],
  },
  {
    label: "Photography",
    icon: "aperture",
    image: galleries[2].thumbnails[2],
  },
];

const productionCapabilities = [
  {
    title: "Brand Films & Corporate Videos",
    description:
      "Cinematic films for companies, institutions, factories, hotels, schools, and premium brands.",
    icon: "film",
    accent: "cyan",
    image: galleries[0].mainImage,
  },
  {
    title: "Product Videos & Social Campaigns",
    description:
      "Short premium videos for launches, ads, reels, product stories, and digital campaigns.",
    icon: "play",
    accent: "orange",
    image: galleries[2].mainImage,
  },
  {
    title: "Photography & Visual Identity",
    description:
      "Professional photo sets, portraits, product shots, event visuals, and branded image libraries.",
    icon: "camera",
    accent: "cyan",
    image: galleries[2].thumbnails[2],
  },
];

const capabilities = [
  { icon: "camera", title: "Cinematic Production", sub: "Story-driven visuals" },
  { icon: "aperture", title: "Color & Finishing", sub: "Premium post-production" },
  { icon: "spark", title: "Sound Design", sub: "Immersive audio" },
  { icon: "film", title: "Strategic Storytelling", sub: "Content that converts" },
];

function SectionLabel({ children }: { children: string }) {
  return (
    <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#56C7FF]">
      {children}
    </p>
  );
}

function Icon({ name }: { name: string }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.8,
  };

  return (
    <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24">
      {name === "film" && (
        <>
          <path {...common} d="M4 6h16v12H4V6Z" />
          <path {...common} d="M8 6v12" />
          <path {...common} d="M16 6v12" />
          <path {...common} d="M4 10h4" />
          <path {...common} d="M16 14h4" />
        </>
      )}
      {name === "play" && (
        <>
          <path {...common} d="M5 6.5h14v11H5v-11Z" />
          <path {...common} d="m10 9 5 3-5 3V9Z" />
        </>
      )}
      {name === "camera" && (
        <>
          <path {...common} d="M4 8h4l1.5-2h5L16 8h4v10H4V8Z" />
          <path {...common} d="M12 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
        </>
      )}
      {name === "aperture" && (
        <>
          <path {...common} d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" />
          <path {...common} d="m14.8 4.45-3.4 5.9" />
          <path {...common} d="M20.25 10.1h-6.8" />
          <path {...common} d="m17.45 18-3.4-5.9" />
          <path {...common} d="m9.2 19.55 3.4-5.9" />
          <path {...common} d="M3.75 13.9h6.8" />
          <path {...common} d="m6.55 6 3.4 5.9" />
        </>
      )}
      {name === "spark" && (
        <>
          <path {...common} d="m12 3 1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6L12 3Z" />
          <path {...common} d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" />
        </>
      )}
      {name === "chart" && (
        <>
          <path {...common} d="M4 19V5" />
          <path {...common} d="M4 19h16" />
          <path {...common} d="M8 15v-4" />
          <path {...common} d="M12 15V8" />
          <path {...common} d="M16 15v-6" />
        </>
      )}
    </svg>
  );
}


function CinematicShowreel() {
  const rm = Boolean(useReducedMotion());
  return (
    <div className="relative w-full">
      <div className="pointer-events-none absolute -right-16 -top-16 h-80 w-80 rounded-full bg-[#FF4B16]/16 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-8 -left-8 h-64 w-64 rounded-full bg-[#56C7FF]/10 blur-3xl" />
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/12 bg-[#060d12] shadow-[0_40px_110px_rgba(0,0,0,0.55),0_0_0_1px_rgba(86,199,255,0.04)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <motion.img
          src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1600&q=85"
          alt="Cinematic showreel"
          className="absolute inset-0 h-full w-full object-cover"
          initial={rm ? undefined : { scale: 1 }}
          animate={rm ? undefined : { scale: 1.06 }}
          transition={rm ? undefined : { duration: 18, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030506]/82 via-[#030506]/22 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_88%_40%,rgba(255,101,0,0.22),transparent_46%),radial-gradient(ellipse_at_8%_65%,rgba(86,199,255,0.13),transparent_40%)]" />
        <div className="pointer-events-none absolute inset-0 opacity-[0.028] [background-image:radial-gradient(circle_at_center,rgba(255,255,255,0.8)_0.5px,transparent_0.6px)] [background-size:2.5px_2.5px]" />
        <div className="pointer-events-none absolute inset-4 rounded-xl border border-white/[0.07]" />
        <div className="pointer-events-none absolute left-5 top-5 h-6 w-6 border-l-[1.5px] border-t-[1.5px] border-[#56C7FF]/55" />
        <div className="pointer-events-none absolute right-5 top-5 h-6 w-6 border-r-[1.5px] border-t-[1.5px] border-white/28" />
        <div className="pointer-events-none absolute bottom-5 left-5 h-6 w-6 border-b-[1.5px] border-l-[1.5px] border-white/22" />
        <div className="pointer-events-none absolute bottom-5 right-5 h-6 w-6 border-b-[1.5px] border-r-[1.5px] border-white/22" />
        <div className="absolute left-6 top-6 flex items-center gap-2 rounded-full border border-white/14 bg-black/45 px-3.5 py-1.5 backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-[#FF4B16] shadow-[0_0_6px_rgba(255,75,22,0.7)]" />
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/82">00:15 SHOWREEL</span>
        </div>
        <div className="absolute right-6 top-6 flex flex-col items-end gap-0.5">
          <span className="text-[10px] font-medium tracking-[0.2em] text-white/40">24 FPS</span>
          <span className="text-[10px] font-medium tracking-[0.2em] text-white/40">1.85:1</span>
        </div>
        <button
          type="button"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-[62px] w-[62px] items-center justify-center rounded-full border border-white/22 bg-white/[0.12] shadow-[0_0_0_14px_rgba(255,255,255,0.04)] backdrop-blur-sm transition duration-300 hover:scale-110 hover:bg-white/[0.2] hover:shadow-[0_0_0_14px_rgba(255,255,255,0.07)]"
          aria-label="Watch showreel"
        >
          <span className="ml-1 h-0 w-0 border-y-[9px] border-l-[15px] border-y-transparent border-l-white/90" />
        </button>
        <div className="pointer-events-none absolute right-[14px] top-1/2 -translate-y-1/2">
          <span
            className="text-[8px] font-bold uppercase tracking-[0.3em] text-white/18"
            style={{ writingMode: "vertical-rl" }}
          >
            NUMIXOR FILMS
          </span>
        </div>
        <div className="absolute bottom-6 left-6">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#56C7FF]/82">PRODUCTION FRAME</p>
          <p className="mt-0.5 text-[9px] uppercase tracking-[0.14em] text-white/42">4K CAPTURE / COLOR GRADE / SOUND DESIGN</p>
        </div>
        <div className="absolute bottom-[26px] right-6 flex items-center gap-1.5">
          <span className="h-[3px] w-5 rounded-full bg-[#FF4B16]" />
          <span className="h-[3px] w-3 rounded-full bg-white/22" />
          <span className="h-[3px] w-3 rounded-full bg-white/22" />
          <span className="h-[3px] w-3 rounded-full bg-white/22" />
        </div>
      </div>
    </div>
  );
}

function GalleryImage({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className: string;
}) {
  return (
    <div
      className={`group relative overflow-hidden rounded-[1.25rem] border border-white/10 bg-[#071015] shadow-[0_18px_54px_rgba(0,0,0,0.2)] ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className="absolute inset-0 block h-full w-full object-cover opacity-100 transition duration-[450ms] ease-out group-hover:scale-[1.03]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#030506]/72 via-[#030506]/24 to-[#030506]/8 transition duration-[250ms] group-hover:from-[#030506]/62" />
      <div className="absolute inset-0 rounded-[1.25rem] ring-1 ring-inset ring-white/5 transition duration-[250ms] group-hover:ring-[#56C7FF]/20" />
    </div>
  );
}

function WorkReelSection() {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <motion.section
      className="relative mx-auto w-full max-w-[1320px] px-5 pb-10 md:px-6 lg:pb-14"
      initial={reducedMotion ? false : "hidden"}
      whileInView="visible"
      viewport={REVEAL_VIEWPORT}
      variants={fadeUpVariants}
      transition={{ duration: 0.8, ease: REVEAL_EASE }}
    >
      <motion.div
        className="relative overflow-hidden rounded-[1.35rem] border border-white/[0.08] bg-white/[0.035] p-3 shadow-[0_22px_70px_rgba(0,0,0,0.22)]"
        initial={reducedMotion ? false : "hidden"}
        whileInView="visible"
        viewport={REVEAL_VIEWPORT}
        variants={staggerContainer}
      >
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#030506] to-transparent" />
        <div className="flex snap-x gap-3 overflow-x-auto scroll-smooth pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {workReel.map((item) => (
            <motion.article
              key={item.label}
              className="group relative h-[126px] min-w-[230px] snap-start overflow-hidden rounded-2xl border border-white/[0.08] bg-[#071015] shadow-[0_16px_42px_rgba(0,0,0,0.2)] transition duration-300 hover:border-[#56C7FF]/18 sm:h-[140px] sm:min-w-[292px] lg:h-[150px] lg:min-w-[300px]"
              variants={fadeUpVariants}
              transition={{ duration: 0.75, ease: REVEAL_EASE }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image}
                alt={item.label}
                className="absolute inset-0 h-full w-full object-cover opacity-90 transition duration-500 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030506]/84 via-[#030506]/20 to-[#030506]/8" />
              <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/5 transition duration-300 group-hover:ring-[#FF4B16]/18" />
              <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full border border-white/10 bg-black/28 px-3 py-2 text-xs font-bold text-white/82 backdrop-blur-md">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FF4B16]/12 text-[#FF4B16]">
                  <Icon name={item.icon} />
                </span>
                {item.label}
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </motion.section>
  );
}

function ProductionCapabilitiesSection() {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <motion.section
      className="relative mx-auto w-full max-w-[1320px] px-5 py-16 md:px-6 lg:py-20"
      initial={reducedMotion ? false : "hidden"}
      whileInView="visible"
      viewport={REVEAL_VIEWPORT}
      variants={fadeUpVariants}
      transition={{ duration: 0.8, ease: REVEAL_EASE }}
    >
      <div className="relative overflow-hidden rounded-[1.75rem] border border-white/[0.08] bg-[#05090c]/70 p-6 shadow-[0_26px_90px_rgba(0,0,0,0.22)] sm:p-8 lg:p-10">
        <div className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-[#56C7FF]/8 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-[#FF4B16]/8 blur-3xl" />

        <div className="relative grid gap-6 lg:grid-cols-[1fr_0.78fr] lg:items-end">
          <div>
            <SectionLabel>PRODUCTION CAPABILITIES</SectionLabel>
            <h2 className="mt-4 max-w-2xl text-3xl font-bold tracking-[-0.05em] text-white sm:text-5xl lg:text-[56px] lg:leading-[0.98]">
              Complete audiovisual production, from idea to final cut.
            </h2>
          </div>
          <p className="max-w-xl text-base leading-8 text-white/58 lg:justify-self-end">
            We handle the creative, production, and post-production layers needed
            to turn your brand into cinematic content.
          </p>
        </div>

        <motion.div
          className="relative mt-8 grid gap-5 lg:grid-cols-3"
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={REVEAL_VIEWPORT}
          variants={staggerContainer}
        >
          {productionCapabilities.map((item) => {
            const isOrange = item.accent === "orange";
            return (
              <motion.article
                key={item.title}
                className="group relative min-h-[330px] overflow-hidden rounded-[1.5rem] border border-white/[0.09] bg-[#071015] p-6 shadow-[0_18px_58px_rgba(0,0,0,0.24)] transition duration-300 hover:-translate-y-1.5 hover:border-white/16 hover:shadow-[0_24px_70px_rgba(0,0,0,0.32)]"
                variants={fadeUpVariants}
                transition={{ duration: 0.75, ease: REVEAL_EASE }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 h-full w-full object-cover opacity-72 transition duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030506] via-[#030506]/58 to-[#030506]/18" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#030506]/72 via-transparent to-transparent" />
                <div className="absolute inset-0 rounded-[1.5rem] ring-1 ring-inset ring-white/6 transition duration-300 group-hover:ring-[#56C7FF]/16" />
                <div className="relative flex h-full min-h-[282px] flex-col justify-between">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl border border-white/12 ${
                      isOrange
                        ? "bg-[#FF4B16]/12 text-[#FF4B16]"
                        : "bg-[#56C7FF]/12 text-[#56C7FF]"
                    }`}
                  >
                    <Icon name={item.icon} />
                  </span>
                  <div>
                    <h3 className="max-w-sm text-2xl font-bold tracking-[-0.04em] text-white sm:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-4 max-w-sm text-sm leading-7 text-white/68">
                      {item.description}
                    </p>
                    <span
                      className={`mt-6 flex h-10 w-10 items-center justify-center rounded-full border text-lg transition duration-300 group-hover:translate-x-1 ${
                        isOrange
                          ? "border-[#FF4B16]/34 text-[#FF4B16]"
                          : "border-[#56C7FF]/34 text-[#56C7FF]"
                      }`}
                    >
                      →
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        <motion.div
          className="relative mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={REVEAL_VIEWPORT}
          variants={staggerContainer}
        >
          {capabilities.map((cap, index) => (
            <motion.div
              key={cap.title}
              className="group flex items-center gap-3 rounded-full border border-white/[0.08] bg-white/[0.035] px-4 py-3 transition duration-300 hover:-translate-y-0.5 hover:bg-white/[0.055]"
              variants={fadeUpVariants}
              transition={{ duration: 0.65, ease: REVEAL_EASE }}
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                  index % 2 === 0
                    ? "bg-[#56C7FF]/10 text-[#56C7FF]"
                    : "bg-[#FF4B16]/10 text-[#FF4B16]"
                }`}
              >
                <Icon name={cap.icon} />
              </span>
              <span>
                <span className="block text-sm font-bold text-white/86">{cap.title}</span>
                <span className="block text-xs text-white/44">{cap.sub}</span>
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}

function ProjectGallery({
  gallery,
}: {
  gallery: (typeof galleries)[number];
}) {
  const reducedMotion = Boolean(useReducedMotion());
  const isAlternate = gallery.count === "02";

  return (
    <motion.article
      className={`group relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#05090c]/90 p-3 shadow-[0_26px_90px_rgba(0,0,0,0.26)] transition duration-300 hover:border-white/16 hover:shadow-[0_30px_92px_rgba(0,0,0,0.32),0_0_0_1px_rgba(86,199,255,0.04)] sm:p-4 ${
        isAlternate ? "lg:translate-x-6" : ""
      }`}
      initial={reducedMotion ? false : "hidden"}
      whileInView="visible"
      viewport={REVEAL_VIEWPORT}
      variants={fadeUpVariants}
      transition={{ duration: 0.8, ease: REVEAL_EASE }}
    >
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#FF4B16]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 left-8 h-64 w-64 rounded-full bg-[#56C7FF]/10 blur-3xl" />

      <div className="relative">
        <div className="relative aspect-[21/9] min-h-[360px] overflow-hidden rounded-[1.45rem] border border-white/10 bg-[#071015] lg:min-h-[440px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={gallery.mainImage}
            alt={gallery.title}
            className={`absolute inset-0 block h-full w-full object-cover opacity-100 transition duration-[650ms] ease-out group-hover:scale-[1.03] ${
              isAlternate ? "object-[58%_50%]" : "object-center"
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#020405] via-[#020405]/34 to-[#020405]/12" />
          <div
            className={`absolute inset-0 ${
              isAlternate
                ? "bg-gradient-to-l from-[#020405]/78 via-[#020405]/30 to-transparent"
                : "bg-gradient-to-r from-[#020405]/82 via-[#020405]/28 to-transparent"
            }`}
          />
          <div className="absolute inset-0 rounded-[1.45rem] ring-1 ring-inset ring-white/8 transition duration-300 group-hover:ring-[#56C7FF]/18" />

          <div className="absolute left-5 right-5 top-5 flex flex-wrap items-center justify-between gap-3 sm:left-7 sm:right-7 sm:top-7">
            <SectionLabel>{gallery.eyebrow}</SectionLabel>
            <div className="flex items-center gap-2 text-xs font-bold text-white/72 sm:text-sm">
              <span className="rounded-full border border-white/12 bg-black/28 px-4 py-2 backdrop-blur-md">
                {gallery.count}
              </span>
              <span className="rounded-full border border-[#56C7FF]/20 bg-[#56C7FF]/10 px-4 py-2 text-[#56C7FF] backdrop-blur-md">
                Case Study
              </span>
            </div>
          </div>

          <div
            className={`absolute bottom-5 left-5 right-5 max-w-2xl sm:bottom-7 sm:left-7 sm:right-7 lg:bottom-9 ${
              isAlternate ? "lg:left-auto lg:max-w-xl lg:text-right" : ""
            }`}
          >
            <h2 className="text-3xl font-bold tracking-[-0.045em] text-white drop-shadow-[0_14px_32px_rgba(0,0,0,0.45)] sm:text-5xl">
              {gallery.title}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-white/70 drop-shadow-[0_12px_24px_rgba(0,0,0,0.36)]">
              {gallery.description}
            </p>
          </div>
        </div>

        <div className="mt-3 grid gap-3 md:grid-cols-3">
          {gallery.thumbnails.map((thumbnail, index) => (
            <GalleryImage
              key={thumbnail}
              src={thumbnail}
              alt={`${gallery.title} thumbnail ${index + 1}`}
              className="h-[130px] sm:h-[150px] lg:h-[170px]"
            />
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export default function AudiovisualProductionPage() {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <main className="min-h-screen overflow-hidden bg-[#030506] text-white">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(86,199,255,0.19),transparent_30%),radial-gradient(circle_at_82%_8%,rgba(255,75,22,0.15),transparent_28%),linear-gradient(180deg,#05070A_0%,#030506_48%,#05070A_100%)]" />
      <div className="pointer-events-none fixed inset-0 opacity-[0.025] [background-image:radial-gradient(circle_at_center,rgba(255,255,255,0.65)_0.6px,transparent_0.7px)] [background-size:3px_3px]" />
      <Navbar activePath="/audiovisual-production" />

      <section className="relative mx-auto w-full max-w-[1320px] px-5 md:px-6 grid items-center gap-10 pt-24 pb-8 lg:grid-cols-[1fr_1.22fr] lg:gap-8 lg:pt-28 lg:pb-10">
        <motion.div
          className="relative z-10"
          initial={reducedMotion ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: REVEAL_EASE }}
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#56C7FF]">
            AUDIOVISUAL PRODUCTION
          </p>
          <h1 className="mt-4 text-[48px] font-black leading-[0.92] tracking-[-0.05em] text-white sm:text-[60px] lg:text-[68px]">
            We create<br />
            visuals that<br />
            <span className="bg-gradient-to-r from-[#56C7FF] to-[#38b6f0] bg-clip-text text-transparent">inspire</span><br />
            <span className="bg-gradient-to-r from-[#FF4B16] to-[#ff8640] bg-clip-text text-transparent">and convert.</span>
          </h1>
          <p className="mt-6 max-w-[420px] text-[15px] leading-[1.82] text-white/56">
            From concept to final cut, we craft cinematic videos, corporate films, and visual content that elevate your brand and communicate your message with impact.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#1a5fd4] to-[#1c9be0] px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_32px_rgba(26,95,212,0.32)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_42px_rgba(26,95,212,0.42)]"
            >
              Explore Our Work
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/20 text-xs">→</span>
            </a>
            <Link
              href="/start-project"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/16 bg-white/[0.05] px-6 py-3.5 text-sm font-bold text-white/82 backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-white/28 hover:text-white"
            >
              Discuss Your Project
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-white/18 text-xs">→</span>
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: REVEAL_EASE, delay: 0.15 }}
        >
          <CinematicShowreel />
        </motion.div>
      </section>

      <WorkReelSection />

      <ProductionCapabilitiesSection />

      <motion.section
        id="work"
        className="mx-auto w-full max-w-[1320px] px-5 pt-16 pb-20 md:px-6 lg:pt-20"
        initial={reducedMotion ? false : "hidden"}
        whileInView="visible"
        viewport={REVEAL_VIEWPORT}
        variants={fadeUpVariants}
        transition={{ duration: 0.8, ease: REVEAL_EASE }}
      >
        <div className="mb-8 grid gap-5 lg:grid-cols-[1fr_0.75fr] lg:items-end">
          <div>
            <SectionLabel>SELECTED CASE STUDIES</SectionLabel>
            <h2 className="mt-4 max-w-3xl text-3xl font-bold tracking-[-0.05em] text-white sm:text-5xl lg:text-[56px] lg:leading-[0.98]">
              Production stories shaped with cinematic precision.
            </h2>
          </div>
          <p className="max-w-xl text-base leading-8 text-white/58 lg:justify-self-end">
            A closer look at how we shape visuals for brands, products, and
            institutions.
          </p>
        </div>
        <div className="space-y-20 lg:space-y-24">
          {galleries.map((gallery) => (
            <ProjectGallery key={gallery.title} gallery={gallery} />
          ))}
        </div>
      </motion.section>

      <motion.section
        className="mx-auto w-full max-w-[1320px] px-5 md:px-6 relative z-10 pt-24 pb-20"
        initial={reducedMotion ? false : "hidden"}
        whileInView="visible"
        viewport={REVEAL_VIEWPORT}
        variants={fadeUpVariants}
        transition={{ duration: 0.8, ease: REVEAL_EASE }}
      >
        <div className="av-section-header">
          <span className="av-eyebrow">OUR PROCESS</span>
          <h2>
            From idea to final impact
          </h2>
          <p>
            A simple production workflow built to move from strategy to final
            delivery with clarity and precision.
          </p>
        </div>
        <motion.div
          className="relative grid gap-5 pl-10 lg:grid-cols-5 lg:gap-4 lg:pl-0 lg:pt-16"
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={REVEAL_VIEWPORT}
          variants={staggerContainer}
        >
          <div className="absolute bottom-6 left-5 top-1 w-px bg-gradient-to-b from-[#56C7FF]/18 via-[#FF4B16]/32 to-[#56C7FF]/18 lg:bottom-auto lg:left-8 lg:right-8 lg:top-6 lg:h-px lg:w-auto lg:bg-gradient-to-r" />
          {process.map(([number, title, text]) => (
            <motion.article
              key={title}
              className="group relative"
              variants={fadeUpVariants}
              transition={{ duration: 0.8, ease: REVEAL_EASE }}
            >
              <span className="absolute -left-[3.25rem] top-0 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-[#061014] text-xs font-bold text-[#FF4B16] shadow-[0_0_24px_rgba(255,101,0,0.08)] transition duration-300 group-hover:border-[#FF4B16]/42 group-hover:bg-[#120907] group-hover:shadow-[0_0_30px_rgba(255,75,22,0.18)] lg:left-1/2 lg:top-[-3.95rem] lg:h-12 lg:w-12 lg:-translate-x-1/2 lg:text-sm">
                {number}
              </span>
              <div className="relative rounded-[1.35rem] border border-white/[0.08] bg-white/[0.055] p-5 shadow-[0_16px_46px_rgba(0,0,0,0.18)] backdrop-blur transition duration-300 group-hover:-translate-y-1 group-hover:border-[#FF4B16]/20 group-hover:bg-white/[0.07] group-hover:shadow-[0_20px_54px_rgba(0,0,0,0.24),0_0_34px_rgba(255,75,22,0.07)] lg:min-h-[168px]">
                <span className="pointer-events-none absolute left-5 right-5 top-0 h-px bg-gradient-to-r from-transparent via-[#56C7FF]/22 to-transparent opacity-70 transition duration-300 group-hover:via-[#FF4B16]/28" />
                <h3 className="font-bold tracking-[-0.02em] text-white">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/68">{text}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </motion.section>

      <motion.section
        className="mx-auto w-full max-w-[1320px] px-5 md:px-6 pt-24 pb-20"
        initial={reducedMotion ? false : "hidden"}
        whileInView="visible"
        viewport={REVEAL_VIEWPORT}
        variants={fadeUpVariants}
        transition={{ duration: 0.8, ease: REVEAL_EASE }}
      >
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#071015] p-8 shadow-[0_28px_90px_rgba(0,0,0,0.22)] sm:p-10 lg:p-12">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1600&q=85"
            alt=""
            className="absolute inset-0 block h-full w-full object-cover opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#030506] via-[#030506]/82 to-[#030506]/50" />
          <motion.div
            className="absolute right-0 top-0 h-72 w-72 rounded-full bg-[#FF4B16]/20 blur-3xl"
            animate={reducedMotion ? undefined : { opacity: [0.72, 1, 0.72] }}
            transition={
              reducedMotion
                ? undefined
                : { duration: 5.2, ease: "easeInOut", repeat: Infinity }
            }
          />
          <motion.div
            className="absolute bottom-0 left-20 h-56 w-56 rounded-full bg-[#56C7FF]/14 blur-3xl"
            animate={reducedMotion ? undefined : { opacity: [0.65, 0.9, 0.65] }}
            transition={
              reducedMotion
                ? undefined
                : { duration: 5.8, ease: "easeInOut", repeat: Infinity }
            }
          />
          <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="max-w-2xl text-3xl font-bold tracking-[-0.045em] text-white sm:text-5xl">
                Ready to create something
                <br />
                <span className="bg-gradient-to-r from-[#56C7FF] to-[#FF4B16] bg-clip-text text-transparent">
                  extraordinary?
                </span>
              </h2>
              <p className="mt-5 text-lg leading-8 text-white/64">
                Let&apos;s build a visual story that sets your brand apart.
              </p>
            </div>
            <Link
              href="/start-project"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-8 py-4 text-base font-bold text-[#030506] transition hover:bg-[#56C7FF]"
            >
              Start Your Project
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </motion.section>

      <footer id="contact" className="relative border-t border-white/10 bg-[#030506]">
        <div className="mx-auto w-full max-w-[1320px] px-5 md:px-6 grid gap-8 py-9 lg:grid-cols-[0.95fr_1.45fr_0.75fr] lg:items-center">
          <div>
            <Wordmark />
            <p className="mt-3 text-sm text-white/52">
              Digital Products • B2B Apps • Audiovisual Content
            </p>
          </div>
          <div className="grid gap-3 text-sm text-white/58 sm:grid-cols-3 lg:justify-items-center">
            <a href="mailto:hello@numixor.com" className="hover:text-[#56C7FF]">
              hello@numixor.com
            </a>
            <a href="tel:+213555123456" className="hover:text-[#56C7FF]">
              +213 555 123 456
            </a>
            <p>Algiers, Algeria</p>
          </div>
          <div className="flex flex-wrap gap-2 lg:justify-end">
            {["LinkedIn", "Instagram", "YouTube", "Behance"].map((item) => (
              <span
                key={item}
                className="flex h-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] px-3 text-xs font-bold text-white/60 transition hover:border-[#FF4B16]/50 hover:text-[#FF4B16]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}
