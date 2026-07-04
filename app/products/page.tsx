import Link from "next/link";
import { FloatingSystemIcons } from "@/components/floating-system-icons";
import { GlassCard } from "@/components/glass-card";
import { GradientText } from "@/components/gradient-text";
import { MagneticButton } from "@/components/magnetic-button";
import { Navbar } from "@/components/navbar";
import { ScrollReveal } from "@/components/scroll-reveal";
import { Wordmark } from "@/components/wordmark";

const process = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We audit your current systems, understand your workflow, and identify where software can remove friction.",
  },
  {
    number: "02",
    title: "Architecture",
    description:
      "We define the technical foundation, user flows, data structure, and product logic before development begins.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "We develop the platform in focused iterations, keeping the product practical, scalable, and aligned with real business needs.",
  },
  {
    number: "04",
    title: "Refine",
    description:
      "We test performance, improve usability, harden security, and prepare the system for real-world usage.",
  },
  {
    number: "05",
    title: "Launch & Support",
    description:
      "We deploy, train your team, monitor the system, and continue improving it after launch.",
  },
];

const selectedSystems = [
  {
    category: "OPERATIONAL DASHBOARD",
    title: "Real-Time Management Dashboard",
    description:
      "A command center for tracking performance, activity, data, and decisions in one place.",
    image: "https://i.imgur.com/LsQ5GhR.png",
  },
  {
    category: "BUSINESS MOBILE APPLICATIONS",
    title: "Business Mobile Applications",
    description:
      "Powerful mobile apps that help teams stay connected, productive, and in control on the move.",
    image: "https://i.imgur.com/FNL2drY.png",
  },
  {
    category: "CORPORATE WEB SYSTEM",
    title: "High-Performance Business Website",
    description:
      "A premium digital headquarters built for credibility, speed, conversion, and growth.",
    image: "https://i.imgur.com/MqMPW8U.png",
  },
];

const techStack = [
  "Next.js",
  "React",
  "Tailwind CSS",
  "TypeScript",
  "Node.js",
];

const faqs = [
  {
    question: "What kind of digital products does NUMIXOR build?",
    answer:
      "We build B2B platforms, dashboards, corporate web systems, internal tools, and mobile applications for businesses that need reliable digital infrastructure.",
  },
  {
    question: "Do you only build websites?",
    answer:
      "No. Websites are only one part of what we do. Our main focus is building operational systems that help businesses manage workflows, data, teams, and growth.",
  },
  {
    question: "Can you work with existing systems?",
    answer:
      "Yes. We can audit your current tools, understand your workflow, and design a solution that connects with or replaces the systems that are slowing you down.",
  },
  {
    question: "Do you provide support after launch?",
    answer:
      "Yes. We can provide maintenance, improvements, monitoring, training, and long-term technical support after the product is launched.",
  },
  {
    question: "How do you price digital product projects?",
    answer:
      "Pricing depends on scope, complexity, integrations, timeline, and support needs. The first step is to understand the system you need and define a clear project scope.",
  },
];

function SectionLabel({ children }: { children: string }) {
  return (
    <p className="text-xs font-bold uppercase tracking-[0.26em] text-orange-300/85">
      {children}
    </p>
  );
}

function SectionHeader({
  eyebrow,
  title,
  description,
  className = "",
}: {
  eyebrow: string;
  title: string;
  description: string;
  className?: string;
}) {
  return (
    <ScrollReveal className={className}>
      <div className="grid gap-6 lg:grid-cols-[1fr_0.82fr] lg:items-end">
        <div>
          <SectionLabel>{eyebrow}</SectionLabel>
          <h2 className="mt-4 max-w-4xl text-3xl font-extrabold leading-[1.08] tracking-[-0.045em] text-white sm:text-5xl">
            {title}
          </h2>
        </div>
        <p className="max-w-2xl text-base leading-8 text-white/60 lg:justify-self-end">
          {description}
        </p>
      </div>
    </ScrollReveal>
  );
}

function SelectedSystemCard({
  system,
}: {
  system: (typeof selectedSystems)[number];
}) {
  return (
    <GlassCard
      as="article"
      className="group grid gap-7 p-5 sm:p-6 lg:grid-cols-[0.42fr_0.58fr] lg:items-center lg:gap-8"
    >
      <div className="lg:pr-4">
        <SectionLabel>{system.category}</SectionLabel>
        <h3 className="mt-4 max-w-lg text-3xl font-extrabold leading-tight tracking-[-0.045em] text-white">
          {system.title}
        </h3>
        <p className="mt-5 max-w-md text-sm leading-7 text-white/60">
          {system.description}
        </p>
      </div>
      <div className="aspect-video w-full overflow-hidden rounded-2xl border border-orange-500/20 bg-black/40 shadow-[0_0_30px_rgba(249,115,22,0.12),inset_0_1px_0_rgba(255,255,255,0.05)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={system.image}
          alt={`${system.title} preview`}
          loading="lazy"
          decoding="async"
          className="h-full w-full scale-[1.02] object-cover object-center transition duration-500 ease-out group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>
    </GlassCard>
  );
}

export default function ProductsPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050505] text-white">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_24%_10%,rgba(249,115,22,0.13),transparent_32%),radial-gradient(circle_at_78%_0%,rgba(245,158,11,0.08),transparent_28%),linear-gradient(180deg,#050505_0%,#080806_48%,#050505_100%)]" />
      <div className="pointer-events-none fixed inset-0 opacity-[0.025] [background-image:linear-gradient(rgba(255,255,255,0.7)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.7)_1px,transparent_1px)] [background-size:88px_88px]" />
      <Navbar activePath="/products" />

      <section className="relative mx-auto grid w-full max-w-[1400px] items-center gap-10 px-5 pb-20 pt-[132px] md:px-6 lg:min-h-[760px] lg:grid-cols-[0.86fr_1.14fr] lg:gap-8 lg:pb-28 lg:pt-[154px]">
        <ScrollReveal className="relative z-10">
          <SectionLabel>DIGITAL PRODUCTS</SectionLabel>
          <h1 className="mt-5 max-w-5xl text-6xl font-extrabold leading-[0.98] tracking-[-0.07em] text-white sm:text-7xl lg:text-[92px]">
            Engineering digital
            <br />
            <GradientText>serious businesses.</GradientText>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-white/64">
            B2B platforms, operational dashboards, and integrated systems —
            built for performance, security, and scale.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <MagneticButton href="/start-project" className="px-7 py-3.5">
              Start Your Project
              <span aria-hidden="true">→</span>
            </MagneticButton>
            <MagneticButton href="#work" variant="secondary" className="px-7 py-3.5">
              See Our Work
              <span aria-hidden="true">→</span>
            </MagneticButton>
          </div>
          <p className="mt-6 max-w-xl text-sm leading-6 text-white/45">
            Built for platforms, dashboards, internal tools, and
            business-critical workflows.
          </p>
        </ScrollReveal>

        <ScrollReveal
          className="relative z-10 -mx-5 sm:-mx-8 lg:-ml-10 lg:-mr-28 xl:-mr-36"
          delay={0.08}
        >
          <div className="relative flex min-h-[380px] items-center justify-center overflow-visible sm:min-h-[500px] lg:min-h-[640px] lg:justify-end">
            <div className="pointer-events-none absolute left-[4%] top-[8%] h-[82%] w-[96%] rounded-full bg-[radial-gradient(circle_at_58%_54%,rgba(249,115,22,0.18),rgba(245,158,11,0.07)_35%,transparent_66%)] blur-3xl" />
            <div className="pointer-events-none absolute bottom-[10%] right-[8%] h-32 w-[72%] rounded-full bg-orange-500/12 blur-[56px]" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://i.imgur.com/rU2gcx2.png"
              alt="NUMIXOR digital infrastructure system preview"
              loading="eager"
              decoding="async"
              className="relative z-10 w-[112%] max-w-none translate-y-1 object-contain object-center [filter:contrast(1.05)_saturate(1.04)_brightness(1.02)_drop-shadow(0_38px_86px_rgba(0,0,0,0.58))] sm:w-[108%] lg:w-[114%] lg:max-w-[1060px] lg:translate-x-3 xl:max-w-[1140px]"
            />
          </div>
        </ScrollReveal>
      </section>

      <FloatingSystemIcons />

      <section id="work" className="relative mx-auto w-full max-w-[1320px] px-5 pb-20 pt-12 md:px-6 lg:pb-28 lg:pt-16">
        <ScrollReveal>
          <div className="max-w-4xl sm:pl-6 lg:pl-10 xl:pl-12">
            <SectionLabel>SELECTED SYSTEMS</SectionLabel>
            <h2 className="mt-4 max-w-4xl text-3xl font-extrabold leading-[1.08] tracking-[-0.045em] text-white sm:text-5xl">
              Digital products designed for operations that cannot afford chaos
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/60">
              A preview of the platforms, dashboards, and web systems NUMIXOR
              designs for business-critical workflows.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal className="mt-12 grid gap-7" delay={0.06}>
          {selectedSystems.map((system) => (
            <SelectedSystemCard key={system.title} system={system} />
          ))}
        </ScrollReveal>
      </section>

      <section id="process" className="relative mx-auto w-full max-w-[1320px] px-5 pb-20 pt-16 md:px-6 lg:pb-32 lg:pt-24">
        <SectionHeader
          eyebrow="OUR PROCESS"
          title="From operational problem to reliable system"
          description="A practical process designed to reduce risk, clarify scope, and turn complex business workflows into usable digital products."
        />

        <ScrollReveal className="mt-12 grid gap-5 lg:grid-cols-5 lg:gap-6" delay={0.06}>
          {process.map((step) => (
            <GlassCard as="article" key={step.number} className="p-6">
              <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-orange-300/20 bg-orange-400/10 text-sm font-extrabold text-orange-100 shadow-[0_0_34px_rgba(249,115,22,0.12)]">
                {step.number}
              </div>
              <h3 className="text-lg font-bold tracking-[-0.03em] text-white">
                {step.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-white/60">
                {step.description}
              </p>
            </GlassCard>
          ))}
        </ScrollReveal>
      </section>

      <section className="relative mx-auto w-full max-w-[1320px] px-5 py-20 md:px-6 lg:py-32">
        <GlassCard hover={false} className="p-8 lg:p-10">
          <ScrollReveal>
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div>
                <SectionLabel>TECH STACK</SectionLabel>
                <h2 className="mt-4 max-w-2xl text-3xl font-extrabold leading-[1.08] tracking-[-0.045em] text-white sm:text-5xl">
                  Modern foundations for scalable products
                </h2>
                <p className="mt-6 max-w-xl text-base leading-8 text-white/60">
                  We use reliable technologies to build fast, maintainable, and
                  secure digital systems.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:justify-end">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/[0.08] bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white/76"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </GlassCard>
      </section>

      <section className="relative mx-auto w-full max-w-[1320px] px-5 py-20 md:px-6 lg:py-32">
        <ScrollReveal>
          <GlassCard hover={false} className="p-8 sm:p-10 lg:p-14">
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(249,115,22,0.12),transparent_42%),radial-gradient(circle_at_84%_18%,rgba(245,158,11,0.10),transparent_34%)]" />
            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="max-w-3xl text-3xl font-extrabold leading-[1.08] tracking-[-0.045em] text-white sm:text-5xl">
                  Your current system may be
                  <br />
                  <GradientText>costing you money every day.</GradientText>
                </h2>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-white/64">
                  Let&apos;s build the infrastructure that helps your team move
                  faster, see clearer, and operate with confidence.
                </p>
                <p className="mt-4 text-sm font-medium text-white/48">
                  Free first discussion. Clear scope. No commitment.
                </p>
              </div>
              <MagneticButton href="/start-project" className="w-fit px-7 py-3.5">
                Start the Conversation
                <span aria-hidden="true">→</span>
              </MagneticButton>
            </div>
          </GlassCard>
        </ScrollReveal>
      </section>

      <section className="relative mx-auto w-full max-w-[1320px] px-5 pb-24 pt-12 md:px-6 lg:pb-32">
        <SectionHeader
          eyebrow="FAQ"
          title="Questions serious teams ask first"
          description="Straight answers about how NUMIXOR approaches digital product work, existing systems, support, and project scope."
        />

        <ScrollReveal className="mt-10 grid gap-5 lg:grid-cols-2 lg:gap-6" delay={0.06}>
          {faqs.map((faq) => (
            <GlassCard as="article" key={faq.question} className="p-6 sm:p-7">
              <h3 className="font-bold tracking-[-0.02em] text-white">
                {faq.question}
              </h3>
              <p className="mt-4 text-sm leading-7 text-white/60">
                {faq.answer}
              </p>
            </GlassCard>
          ))}
        </ScrollReveal>
      </section>

      <footer id="contact" className="relative border-t border-white/[0.08] bg-[#050505]">
        <div className="mx-auto grid w-full max-w-[1320px] gap-8 px-5 py-10 md:px-6 lg:grid-cols-[1.1fr_0.65fr_0.65fr_0.75fr]">
          <div>
            <Wordmark />
            <p className="mt-4 max-w-xs text-sm leading-6 text-white/55">
              Digital infrastructure for businesses that move fast.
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
              <Link href="/products" className="block hover:text-orange-300">
                Digital Products
              </Link>
              <Link
                href="/audiovisual-production"
                className="block hover:text-orange-300"
              >
                Audiovisual
              </Link>
              <Link
                href="/senior-solutions"
                className="block hover:text-orange-300"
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
              <a href="#work" className="block hover:text-orange-300">
                Selected Systems
              </a>
              <a href="#process" className="block hover:text-orange-300">
                Our Process
              </a>
              <a href="#work" className="block hover:text-orange-300">
                Digital Products
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-white/72">
              Contact
            </h3>
            <div className="mt-4 space-y-2 text-sm text-white/58">
              <Link href="/contact" className="block hover:text-orange-300">
                Contact page
              </Link>
              <Link
                href="/start-project"
                className="block hover:text-orange-300"
              >
                Start a project
              </Link>
            </div>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-white/72">
              Next Step
            </h3>
            <div className="mt-4 space-y-2 text-sm text-white/58">
              <Link
                href="/start-project"
                className="block hover:text-orange-300"
              >
                Start Your Project
              </Link>
              <Link href="/contact" className="block hover:text-orange-300">
                Talk to NUMIXOR
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
