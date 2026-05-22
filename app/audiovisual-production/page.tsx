import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Wordmark } from "@/components/wordmark";

const services = [
  {
    title: "Corporate Videos",
    description:
      "Professional corporate films that showcase your company, values and expertise.",
    icon: "film",
  },
  {
    title: "Product Videos",
    description:
      "High-quality product videos that highlight features and drive customer interest.",
    icon: "play",
  },
  {
    title: "Industrial & Documentary",
    description:
      "Industrial films and documentaries that capture real processes and people.",
    icon: "camera",
  },
  {
    title: "Photography",
    description:
      "Corporate photography, industrial shoots and professional visual content.",
    icon: "aperture",
  },
  {
    title: "Social Media Content",
    description:
      "Short-form videos and content optimized for social media and digital campaigns.",
    icon: "spark",
  },
];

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


function HeroVisual() {
  return (
    <div className="relative min-h-[360px] lg:min-h-[540px]">
      <div className="absolute inset-0 rounded-full bg-[#56C7FF]/12 blur-3xl" />
      <div className="absolute bottom-8 right-4 h-72 w-72 rounded-full bg-[#FF4B16]/16 blur-3xl" />
      <div className="relative h-full min-h-[360px] overflow-hidden rounded-[2rem] border border-white/10 bg-[#071015] shadow-[0_32px_86px_rgba(0,0,0,0.32)] lg:min-h-[540px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1600&q=85"
          alt="Cinematic camera production setup"
          className="absolute inset-0 block h-full w-full object-cover object-[50%_50%] opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030506] via-[#030506]/45 to-[#030506]/5" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_28%,rgba(255,101,0,0.22),transparent_34%),radial-gradient(circle_at_12%_70%,rgba(86,199,255,0.16),transparent_35%)]" />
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
        className="absolute inset-0 block h-full w-full object-cover opacity-100 transition duration-[450ms] ease-out group-hover:scale-[1.04]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#030506]/72 via-[#030506]/24 to-[#030506]/8 transition duration-[250ms] group-hover:from-[#030506]/62" />
      <div className="absolute inset-0 rounded-[1.25rem] ring-1 ring-inset ring-white/5 transition duration-[250ms] group-hover:ring-[#FF6500]/25" />
    </div>
  );
}

function ProjectGallery({
  gallery,
}: {
  gallery: (typeof galleries)[number];
}) {
  return (
    <article className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.035] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.18)] sm:p-8 lg:p-10">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#FF4B16]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 left-8 h-64 w-64 rounded-full bg-[#56C7FF]/10 blur-3xl" />

      <div className="relative">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-3xl">
            <SectionLabel>{gallery.eyebrow}</SectionLabel>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.045em] text-white sm:text-5xl">
              {gallery.title}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-white/62">
              {gallery.description}
            </p>
          </div>
          <div className="flex items-center gap-3 text-sm font-bold text-white/58">
            <span className="rounded-full border border-white/10 bg-white/[0.06] px-4 py-2">
              {gallery.count}
            </span>
            <span className="rounded-full border border-[#56C7FF]/20 bg-[#56C7FF]/10 px-4 py-2 text-[#56C7FF]">
              Case Study
            </span>
          </div>
        </div>

        <div className="mt-6">
          <GalleryImage
            src={gallery.mainImage}
            alt={gallery.title}
            className="h-[320px] sm:h-[420px] lg:h-[500px]"
          />
        </div>

        <div className="mt-[18px] grid gap-[18px] md:grid-cols-3">
          {gallery.thumbnails.map((thumbnail, index) => (
            <GalleryImage
              key={thumbnail}
              src={thumbnail}
              alt={`${gallery.title} thumbnail ${index + 1}`}
              className="h-[190px] sm:h-[220px]"
            />
          ))}
        </div>
      </div>
    </article>
  );
}

export default function AudiovisualProductionPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#030506] text-white">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(86,199,255,0.16),transparent_30%),radial-gradient(circle_at_82%_8%,rgba(255,75,22,0.12),transparent_28%),linear-gradient(180deg,#05070A_0%,#030506_48%,#05070A_100%)]" />
      <Navbar activePath="/audiovisual-production" />

      <section className="mx-auto w-full max-w-[1320px] px-5 md:px-6 relative grid items-center gap-10 pt-[140px] pb-[72px] lg:min-h-[620px] lg:grid-cols-[0.92fr_1.08fr]">
        <div className="relative z-10">
          <SectionLabel>AUDIOVISUAL PRODUCTION</SectionLabel>
          <h1 className="mt-5 max-w-3xl text-5xl font-bold tracking-[-0.06em] text-white sm:text-6xl lg:text-[76px] lg:leading-[0.95]">
            We create visuals
            <br />
            that inspire
            <br />
            <span className="bg-gradient-to-r from-[#56C7FF] to-[#FF4B16] bg-clip-text text-transparent">
              and convert.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-white/68">
            From concept to final cut, we produce cinematic videos, corporate
            films and visual content that elevate your brand and communicate
            your message with impact.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#work"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#56C7FF] px-5 py-3 text-sm font-bold text-[#030506] shadow-[0_18px_40px_rgba(86,199,255,0.18)] transition hover:-translate-y-0.5 hover:bg-white"
            >
              Explore Our Work
              <span aria-hidden="true">→</span>
            </a>
            <Link
              href="/start-project"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:border-[#FF4B16]/50 hover:text-[#FF4B16]"
            >
              Discuss Your Project
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <HeroVisual />
      </section>

      <section id="work" className="mx-auto w-full max-w-[1320px] px-5 md:px-6 pt-[72px]">
        <div className="space-y-[72px]">
          {galleries.map((gallery) => (
            <ProjectGallery key={gallery.title} gallery={gallery} />
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1320px] px-5 md:px-6 relative z-10 pt-[80px] pb-[45px]">
        <div className="av-section-header">
          <span className="av-eyebrow">WHAT WE DO</span>
          <h2>
            Complete audiovisual solutions
          </h2>
          <p>
            From corporate videos to social campaigns, we create visual assets
            designed to strengthen your brand presence.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {services.map((service) => (
            <article
              key={service.title}
              className="group relative flex min-h-[190px] transform-none flex-col rounded-[22px] border border-white/[0.1] bg-white/[0.065] p-6 opacity-100 shadow-[0_16px_46px_rgba(0,0,0,0.16)] transition-[transform,border-color,box-shadow,background] duration-[250ms] ease-out hover:-translate-y-1.5 hover:border-[#FF6500]/35 hover:bg-white/[0.085] hover:shadow-[0_18px_45px_rgba(255,101,0,0.10)]"
            >
              <span className="mb-7 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#56C7FF]/15 text-[#56C7FF] opacity-100 transition group-hover:bg-[#FF4B16]/12 group-hover:text-[#FF4B16]">
                <Icon name={service.icon} />
              </span>
              <h3 className="font-bold tracking-[-0.02em] text-white opacity-100">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-white/70 opacity-100">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1320px] px-5 md:px-6 relative z-10 pt-[45px] pb-[45px]">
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
        <div className="relative grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          <div className="absolute left-8 right-8 top-6 hidden h-px bg-gradient-to-r from-[#56C7FF]/20 via-[#FF4B16]/35 to-[#56C7FF]/20 lg:block" />
          {process.map(([number, title, text]) => (
            <article key={title} className="relative rounded-[1.5rem] border border-white/10 bg-white/[0.07] p-5 shadow-[0_14px_42px_rgba(0,0,0,0.16)]">
              <span className="relative z-10 mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-white/12 bg-[#061014] text-sm font-bold text-[#FF4B16] shadow-[0_0_28px_rgba(255,101,0,0.10)]">
                {number}
              </span>
              <h3 className="font-bold tracking-[-0.02em] text-white">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/68">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1320px] px-5 md:px-6 pt-[45px] pb-[70px]">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#071015] p-8 shadow-[0_28px_90px_rgba(0,0,0,0.22)] sm:p-10 lg:p-12">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1600&q=85"
            alt=""
            className="absolute inset-0 block h-full w-full object-cover opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#030506] via-[#030506]/82 to-[#030506]/50" />
          <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-[#FF4B16]/20 blur-3xl" />
          <div className="absolute bottom-0 left-20 h-56 w-56 rounded-full bg-[#56C7FF]/14 blur-3xl" />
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
              className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#030506] transition hover:bg-[#56C7FF]"
            >
              Start Your Project
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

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
