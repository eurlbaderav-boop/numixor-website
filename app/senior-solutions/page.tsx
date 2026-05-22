import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Wordmark } from "@/components/wordmark";

const ecosystemLayers = [
  {
    number: "01",
    label: "ATTRACT",
    tone: "blue",
    description:
      "Visual content, storytelling, and premium web presence that attract attention and build trust.",
    modules: [
      {
        title: "Brand & Content",
        text: "Audiovisual storytelling, photography, and campaign assets.",
      },
      {
        title: "Website Presence",
        text: "Premium websites that present the company, products, and services.",
      },
    ],
  },
  {
    number: "02",
    label: "OPERATE",
    tone: "purple",
    description:
      "Apps, portals, dashboards, and automation systems that help the company operate better.",
    modules: [
      {
        title: "Business Applications",
        text: "Custom apps, portals, and smart operational tools.",
      },
      {
        title: "Dashboards & Automation",
        text: "Executive dashboards, internal systems, and workflow automation.",
      },
    ],
  },
  {
    number: "03",
    label: "GROW",
    tone: "orange",
    description:
      "Catalogues, presentations, analytics, optimization, and growth tools that help the company sell and scale.",
    modules: [
      {
        title: "Sales Enablement",
        text: "Catalogues, presentations, social assets, and conversion tools.",
      },
      {
        title: "Performance & Growth",
        text: "Data insights, optimization, and strategic scaling.",
      },
    ],
  },
];

const loopSteps = [
  {
    title: "Capture",
    text: "We create professional visual material for the company.",
  },
  {
    title: "Present",
    text: "We place the brand, products and services inside a premium website or application.",
  },
  {
    title: "Convert",
    text: "Clients, partners and teams interact through forms, requests, catalogues and digital flows.",
  },
  {
    title: "Control",
    text: "The company tracks everything through dashboards and improves decisions.",
  },
];

const businessBenefits = [
  {
    number: "01",
    title: "Attract better clients",
    text: "With premium visuals, website presence, and strategic content that makes your company look serious, trustworthy, and ready for bigger opportunities.",
    tone: "blue",
  },
  {
    number: "02",
    title: "Operate with clarity",
    text: "With apps, dashboards, and automation that organize internal work, reduce manual effort, and help your team make faster decisions.",
    tone: "purple",
  },
  {
    number: "03",
    title: "Grow with data",
    text: "With sales assets, performance tracking, and optimization tools that help you understand what works and scale with confidence.",
    tone: "orange",
  },
];

const systemFlow = ["Content", "Website", "Applications", "Dashboards", "Growth"];

function SectionLabel({ children }: { children: string }) {
  return (
    <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#56C7FF]">
      {children}
    </p>
  );
}


function EcosystemDiagram() {
  return (
    <section className="senior-architecture-section site-container">
      <div className="senior-architecture-header">
        <h2>The Numixor Growth Ecosystem</h2>
        <p>
          One connected architecture that helps companies attract, operate, and
          grow through digital systems and audiovisual content.
        </p>
      </div>

      <div className="senior-architecture-map">
        <aside className="senior-data-spine" aria-label="Data and insights layer">
          <span className="senior-data-spine-line" />
          <span className="senior-data-spine-dot senior-data-spine-dot-top" />
          <span className="senior-data-spine-dot senior-data-spine-dot-mid" />
          <span className="senior-data-spine-dot senior-data-spine-dot-bottom" />
          <p>DATA & INSIGHTS LAYER — connects every stage</p>
        </aside>

        <div className="senior-architecture-layers">
          {ecosystemLayers.map((layer) => (
            <article
              className={`senior-architecture-layer senior-architecture-layer-${layer.tone}`}
              key={layer.label}
            >
              <div className="senior-layer-intro">
                <span>{layer.number}</span>
                <div>
                  <h3>{layer.label}</h3>
                  <p>{layer.description}</p>
                </div>
              </div>

              <div className="senior-layer-modules">
                {layer.modules.map((module, index) => (
                  <div className="senior-layer-module" key={module.title}>
                    <span className="senior-module-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        {index === 0 ? (
                          <>
                            <path d="M5 6.5h14v11H5z" />
                            <path d="M9 11.5h6" />
                            <path d="M9 14.5h4" />
                          </>
                        ) : (
                          <>
                            <path d="M4.5 12h15" />
                            <path d="M14.5 7l5 5-5 5" />
                            <circle cx="7" cy="12" r="2.4" />
                          </>
                        )}
                      </svg>
                    </span>
                    <div>
                      <h4>{module.title}</h4>
                      <p>{module.text}</p>
                    </div>
                    {index === 0 && <span className="senior-module-flow" />}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function BusinessImpactSection() {
  return (
    <section className="senior-impact-section site-container">
      <div className="senior-impact-header">
        <SectionLabel>BUSINESS IMPACT</SectionLabel>
        <h2>How this helps your business</h2>
        <p>
          A connected ecosystem creates clarity across your brand, operations,
          and growth — so every asset works together instead of standing alone.
        </p>
      </div>

      <div className="senior-benefit-grid">
        {businessBenefits.map((benefit) => (
          <article
            className={`senior-benefit-card senior-benefit-card-${benefit.tone}`}
            key={benefit.title}
          >
            <span>{benefit.number}</span>
            <h3>{benefit.title}</h3>
            <p>{benefit.text}</p>
          </article>
        ))}
      </div>

      <article className="senior-system-card">
        <div>
          <h3>Built as one system, not separate services</h3>
          <p>
            Instead of creating isolated visuals, websites, apps, or dashboards,
            Numixor connects everything into one ecosystem. Your content
            attracts attention, your website converts interest, your
            applications organize operations, and your dashboards help track
            growth.
          </p>
        </div>

        <div className="senior-system-flow" aria-label="Connected system flow">
          {systemFlow.map((item, index) => (
            <span key={item}>
              {item}
              {index < systemFlow.length - 1 && <b aria-hidden="true">→</b>}
            </span>
          ))}
        </div>
      </article>
    </section>
  );
}

export default function SeniorSolutionsPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#030506] text-white">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(86,199,255,0.15),transparent_30%),radial-gradient(circle_at_82%_8%,rgba(255,75,22,0.12),transparent_28%),linear-gradient(180deg,#05070A_0%,#030506_52%,#05070A_100%)]" />
      <Navbar activePath="/senior-solutions" />

      <section className="site-container relative z-10 py-12 text-center lg:py-16">
        <div className="mx-auto max-w-4xl">
          <SectionLabel>SENIOR SOLUTIONS</SectionLabel>
          <h1 className="mx-auto mt-4 max-w-4xl text-5xl font-bold tracking-[-0.06em] text-white sm:text-6xl lg:text-[76px] lg:leading-[0.92]">
            A Complete Growth Ecosystem
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-white/68">
            Numixor connects audiovisual production, websites, apps, dashboards
            and social media assets into one coherent system that helps
            companies communicate, sell and operate better.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href="#ecosystem"
              className="inline-flex items-center justify-center rounded-full bg-[#56C7FF] px-5 py-3 text-sm font-bold text-[#030506] shadow-[0_18px_40px_rgba(86,199,255,0.18)] transition hover:bg-white"
            >
              Explore the ecosystem
            </a>
            <Link
              href="/start-project"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.06] px-5 py-3 text-sm font-bold text-white transition hover:border-[#FF4B16]/50 hover:text-[#FF4B16]"
            >
              Start a Project
            </Link>
          </div>
        </div>
      </section>

      <div id="ecosystem" className="relative z-10">
        <EcosystemDiagram />
      </div>

      <BusinessImpactSection />

      <section className="site-container py-10">
        <div className="mb-8 max-w-3xl">
          <SectionLabel>OPERATING MODEL</SectionLabel>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.045em] text-white sm:text-5xl">
            How the Numixor Loop works
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {loopSteps.map((step, index) => (
            <article
              key={step.title}
              className="rounded-[1.5rem] border border-white/10 bg-white/[0.05] p-5 shadow-[0_16px_46px_rgba(0,0,0,0.16)]"
            >
              <span className="mb-5 flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FF4B16]/10 text-sm font-bold text-[#FF4B16]">
                {index + 1}
              </span>
              <h3 className="text-xl font-bold tracking-[-0.03em] text-white">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-white/58">{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <footer id="contact" className="relative mt-10 border-t border-white/10 bg-[#030506]">
        <div className="site-container grid gap-8 py-9 lg:grid-cols-[0.95fr_1.45fr_0.75fr] lg:items-center">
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
