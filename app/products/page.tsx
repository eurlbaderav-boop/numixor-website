import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Wordmark } from "@/components/wordmark";

const projectShowcases = [
  {
    category: "B2B PLATFORM",
    title: "B2B Sales Platform",
    image: "https://i.imgur.com/mcHmy1R.png",
    fit: "contain",
  },
  {
    category: "WEBSITE CREATION",
    title: "Corporate Website Experience",
    image: "https://i.imgur.com/ZHeAT0v.png",
    fit: "cover",
  },
  {
    category: "SMART APPLICATION",
    title: "Smart Algorithmic Application",
    image: "https://i.imgur.com/u93DuiZ.png",
    fit: "cover",
  },
];

const services = [
  {
    title: "B2B Applications",
    description:
      "Custom web applications that streamline workflows and drive business growth.",
    icon: "cube",
  },
  {
    title: "Corporate Websites",
    description:
      "High-performance websites that communicate your brand and convert visitors.",
    icon: "globe",
  },
  {
    title: "Admin Dashboards",
    description:
      "Powerful dashboards that turn data into actionable business insights.",
    icon: "chart",
  },
  {
    title: "Mobile Apps",
    description:
      "Native and cross-platform mobile apps built for engagement and scale.",
    icon: "phone",
  },
  {
    title: "Internal Tools",
    description:
      "Secure internal tools that improve efficiency and empower your teams.",
    icon: "briefcase",
  },
];

const process = [
  {
    number: "01",
    title: "Discover",
    description: "We understand your goals, users, and business challenges.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "We define the strategy, features, roadmap, and technical approach.",
  },
  {
    number: "03",
    title: "Design",
    description: "We craft intuitive UI/UX that delivers clarity and delight.",
  },
  {
    number: "04",
    title: "Develop",
    description:
      "We build robust, scalable solutions with clean, maintainable code.",
  },
  {
    number: "05",
    title: "Launch",
    description:
      "We test, deploy, and support your product for long-term success.",
  },
];

function SectionLabel({ children }: { children: string }) {
  return (
    <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#56C7FF]">
      {children}
    </p>
  );
}

function LineIcon({ name }: { name: string }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.8,
  };

  return (
    <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24">
      {name === "cube" && (
        <>
          <path {...common} d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
          <path {...common} d="M12 12 4.4 7.6" />
          <path {...common} d="M12 12v8.5" />
          <path {...common} d="m12 12 7.6-4.4" />
        </>
      )}
      {name === "globe" && (
        <>
          <path {...common} d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" />
          <path {...common} d="M3.6 9h16.8" />
          <path {...common} d="M3.6 15h16.8" />
          <path {...common} d="M12 3a14 14 0 0 1 0 18" />
          <path {...common} d="M12 3a14 14 0 0 0 0 18" />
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
      {name === "phone" && (
        <>
          <path {...common} d="M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
          <path {...common} d="M11 17h2" />
        </>
      )}
      {name === "briefcase" && (
        <>
          <path {...common} d="M9 7V6a3 3 0 0 1 6 0v1" />
          <path {...common} d="M4 8h16v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8Z" />
          <path {...common} d="M4 13h16" />
        </>
      )}
    </svg>
  );
}


function ProjectImage({
  src,
  alt,
  fit = "cover",
  className,
}: {
  src: string;
  alt: string;
  fit?: string;
  className: string;
}) {
  return (
    <div
      className={`group relative overflow-hidden rounded-[1.15rem] border border-white/10 bg-[#071015] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`h-full w-full ${
          fit === "contain" ? "object-contain p-2" : "object-cover"
        } opacity-100 transition duration-[350ms] ease-out group-hover:scale-[1.035]`}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030506]/28 via-transparent to-white/[0.02]" />
    </div>
  );
}

function ProjectShowcase({
  category,
  title,
  image,
  fit,
}: {
  category: string;
  title: string;
  image: string;
  fit: string;
}) {
  return (
    <article className="group">
      <SectionLabel>{category}</SectionLabel>
      <h2 className="mt-3 text-2xl font-bold tracking-[-0.04em] text-white">
        {title}
      </h2>
      <ProjectImage
        src={image}
        alt={`${title} main preview`}
        fit={fit}
        className="mt-4 h-[236px] sm:h-[260px] xl:h-[280px]"
      />
      <div className="mt-4 grid grid-cols-3 gap-3">
        {[0, 1, 2].map((index) => (
          <ProjectImage
            key={index}
            src={image}
            alt={`${title} thumbnail ${index + 1}`}
            fit={fit}
            className="h-[78px] sm:h-[86px]"
          />
        ))}
      </div>
    </article>
  );
}

function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_0.85fr] lg:items-end">
      <div>
        <SectionLabel>{eyebrow}</SectionLabel>
        <h2 className="mt-3 max-w-3xl text-3xl font-bold tracking-[-0.045em] text-white sm:text-5xl">
          {title}
        </h2>
      </div>
      <p className="max-w-2xl text-base leading-7 text-white/62 lg:justify-self-end">
        {description}
      </p>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#030506] text-white">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_18%_8%,rgba(86,199,255,0.16),transparent_30%),radial-gradient(circle_at_82%_6%,rgba(255,75,22,0.14),transparent_29%),linear-gradient(180deg,#05070A_0%,#030506_52%,#05070A_100%)]" />
      <Navbar activePath="/products" />

      <section className="relative mx-auto grid w-full max-w-[1320px] items-center gap-10 px-5 pt-[120px] pb-[60px] md:px-6 lg:min-h-[670px] lg:grid-cols-[0.78fr_1.22fr]">
        <div className="relative z-10">
          <SectionLabel>DIGITAL PRODUCTS</SectionLabel>
          <h1 className="mt-5 max-w-3xl text-5xl font-bold tracking-[-0.06em] text-white sm:text-6xl lg:text-[76px] lg:leading-[0.95]">
            We build digital
            <br />
            products that
            <br />
            <span className="bg-gradient-to-r from-[#56C7FF] via-[#E1A2C5] to-[#FF4B16] bg-clip-text text-transparent">
              scale and perform.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-white/68">
            We design and develop powerful digital products—B2B applications,
            corporate websites, dashboards, mobile apps, and internal
            tools—built for performance, security, and growth.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#solutions"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#56C7FF] px-5 py-3 text-sm font-bold text-[#030506] shadow-[0_18px_40px_rgba(86,199,255,0.18)] transition hover:-translate-y-0.5 hover:bg-white"
            >
              Explore Solutions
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

        <div className="relative min-h-[330px] lg:min-h-[520px]">
          <div className="absolute left-8 top-10 h-72 w-72 rounded-full bg-[#56C7FF]/14 blur-3xl" />
          <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-[#FF4B16]/18 blur-3xl" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://i.imgur.com/yqars1r.png"
            alt="Digital products dashboard previews"
            className="relative z-10 h-full min-h-[330px] w-full object-contain opacity-100 drop-shadow-[0_36px_70px_rgba(0,0,0,0.45)] lg:min-h-[520px]"
          />
        </div>
      </section>

      <section className="relative mx-auto w-full max-w-[1320px] px-5 pt-[56px] pb-[86px] md:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-11">
          {projectShowcases.map((project) => (
            <ProjectShowcase key={project.title} {...project} />
          ))}
        </div>
      </section>

      <section id="solutions" className="relative mx-auto w-full max-w-[1320px] px-5 py-[82px] md:px-6">
        <SectionHeader
          eyebrow="WHAT WE BUILD"
          title="Premium systems for business teams"
          description="End-to-end digital products designed to solve real business problems, improve operations, and deliver exceptional user experiences."
        />

        <div className="mt-8 grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {services.map((service) => (
            <article
              key={service.title}
              className="group relative flex min-h-[184px] transform-none flex-col rounded-[22px] border border-white/[0.1] bg-white/[0.055] p-6 opacity-100 shadow-[0_16px_46px_rgba(0,0,0,0.16)] transition-[transform,border-color,box-shadow,background] duration-[250ms] ease-out hover:-translate-y-1.5 hover:border-[#56C7FF]/35 hover:bg-white/[0.075] hover:shadow-[0_18px_45px_rgba(86,199,255,0.10)]"
            >
              <span className="mb-6 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#56C7FF]/15 text-[#56C7FF] opacity-100 transition group-hover:bg-[#56C7FF]/20 group-hover:text-white">
                <LineIcon name={service.icon} />
              </span>
              <h3 className="font-bold tracking-[-0.02em] text-white opacity-100">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-white/68 opacity-100">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="relative mx-auto w-full max-w-[1320px] px-5 py-[82px] md:px-6">
        <SectionHeader
          eyebrow="OUR PROCESS"
          title="From strategy to launch"
          description="A proven, collaborative process that ensures your product is built with clarity, quality, and speed."
        />

        <div className="relative mt-8 grid gap-5 lg:grid-cols-5">
          <div className="absolute left-8 right-8 top-6 hidden h-px bg-gradient-to-r from-[#FF4B16]/25 via-[#FF4B16]/45 to-[#FF4B16]/25 lg:block" />
          {process.map((step) => (
            <article
              key={step.number}
              className="relative rounded-[1.5rem] border border-[#FF6500]/24 bg-white/[0.055] p-5 shadow-[0_14px_42px_rgba(0,0,0,0.16)] transition duration-[250ms] hover:-translate-y-1.5 hover:border-[#FF6500]/45 hover:shadow-[0_18px_48px_rgba(255,101,0,0.10)]"
            >
              <span className="relative z-10 mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-[#FF6500]/45 bg-[#FF6500]/10 text-sm font-bold text-white shadow-[0_0_28px_rgba(255,101,0,0.16)]">
                {step.number}
              </span>
              <h3 className="font-bold tracking-[-0.02em] text-white">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-white/68">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="relative mx-auto w-full max-w-[1320px] px-5 pt-[66px] pb-[82px] md:px-6">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#071015] p-8 shadow-[0_28px_90px_rgba(0,0,0,0.22)] sm:p-10 lg:p-12">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://i.imgur.com/mcHmy1R.png"
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#030506] via-[#030506]/84 to-[#030506]/52" />
          <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-[#FF4B16]/20 blur-3xl" />
          <div className="absolute bottom-0 left-20 h-56 w-56 rounded-full bg-[#56C7FF]/14 blur-3xl" />
          <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="max-w-2xl text-3xl font-bold tracking-[-0.045em] text-white sm:text-5xl">
                Ready to build something
                <br />
                <span className="bg-gradient-to-r from-[#56C7FF] to-[#FF4B16] bg-clip-text text-transparent">
                  extraordinary?
                </span>
              </h2>
              <p className="mt-5 text-lg leading-8 text-white/64">
                Let&apos;s build a digital product that drives real impact for
                your business.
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
        <div className="mx-auto grid w-full max-w-[1320px] gap-8 px-5 py-9 md:px-6 lg:grid-cols-[1fr_0.65fr_0.65fr_0.7fr_0.8fr]">
          <div>
            <Wordmark />
            <p className="mt-4 max-w-xs text-sm leading-6 text-white/58">
              Digital solutions that drive growth, performance, and lasting
              impact.
            </p>
            <p className="mt-8 text-xs text-white/38">
              © 2024 Numixor. All rights reserved.
            </p>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-white/72">
              Solutions
            </h3>
            <div className="mt-4 space-y-2 text-sm text-white/58">
              <Link href="/products" className="block hover:text-[#56C7FF]">
                Digital Products
              </Link>
              <Link
                href="/audiovisual-production"
                className="block hover:text-[#56C7FF]"
              >
                Audiovisual
              </Link>
              <Link
                href="/senior-solutions"
                className="block hover:text-[#56C7FF]"
              >
                Senior Solutions
              </Link>
            </div>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-white/72">
              Company
            </h3>
            <div className="mt-4 space-y-2 text-sm text-white/58">
              <a href="#solutions" className="block hover:text-[#56C7FF]">
                About Us
              </a>
              <a href="#solutions" className="block hover:text-[#56C7FF]">
                Our Process
              </a>
              <a href="#solutions" className="block hover:text-[#56C7FF]">
                Case Studies
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-white/72">
              Contact
            </h3>
            <div className="mt-4 space-y-2 text-sm text-white/58">
              <a href="mailto:hello@numixor.com" className="block hover:text-[#56C7FF]">
                hello@numixor.com
              </a>
              <a href="tel:+15551234567" className="block hover:text-[#56C7FF]">
                +1 (555) 123-4567
              </a>
              <p>New York, NY</p>
            </div>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-white/72">
              Follow Us
            </h3>
            <div className="mt-4 flex flex-wrap gap-3">
              {["in", "x", "dr", "ig"].map((item) => (
                <span
                  key={item}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-xs font-bold text-white/70 transition hover:border-[#FF4B16]/50 hover:text-[#FF4B16]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
