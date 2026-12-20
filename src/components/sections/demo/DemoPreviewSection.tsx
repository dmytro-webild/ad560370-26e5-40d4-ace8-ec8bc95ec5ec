import { Fragment, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import ButtonExpand from "@/components/buttons/ButtonExpand";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type DemoClientNiche = {
  id: string;
  niche: string;
  clientName: string;
  tagline: string;
  recommendedPackage: "Launch ($1,999)" | "Pro ($3,499)";
  demoHref: string;
  imageSrc: string;
  features: { name: string; tag: string; description: string }[];
};

const CLIENT_DEMOS: DemoClientNiche[] = [
  {
    id: "hospitality",
    niche: "Cafe & Culinary",
    clientName: "Solstice Coffee Roasters",
    tagline: "High-converting single origin cafe experience with online ordering.",
    recommendedPackage: "Launch ($1,999)",
    demoHref: "/demo/launch",
    imageSrc: "https://img.b2bpic.net/free-photo/traditional-spanish-food-world-tourism-day_23-2149114036.jpg",
    features: [
      { name: "Fast 7-Day Launch", tag: "Speed", description: "Complete brand layout ready in days." },
      { name: "Mobile Menu & Orders", tag: "UX", description: "Instant tap-to-order interface." },
      { name: "Human Review Gate", tag: "Quality", description: "100% human tested code & copy." },
    ],
  },
  {
    id: "tech",
    niche: "SaaS & AI Platform",
    clientName: "Keel Cloud AI",
    tagline: "Immersive 3D laptop screen zoom & weight-shifting typography for tech leaders.",
    recommendedPackage: "Pro ($3,499)",
    demoHref: "/demo/pro",
    imageSrc: "https://img.b2bpic.net/free-photo/businessman-working-freelance-with-greenscreen-laptop-company-office-looking-pc-display-with-blank-chroma-key-template-isolated-copyspace-mockup-background_482257-46253.jpg",
    features: [
      { name: "3D Laptop Screen Zoom", tag: "Interactive 3D", description: "Seamless camera zoom straight into live web app." },
      { name: "Kinetic Font Weight Shifts", tag: "Typography", description: "Headline letters shift dynamically on scroll." },
      { name: "Expanding Action Buttons", tag: "Conversion", description: "High-contrast fill CTA controls." },
    ],
  },
  {
    id: "agency",
    niche: "Architecture & Studio",
    clientName: "Apex Design & Build",
    tagline: "Before & after interactive image comparison and visual glass lens showcase.",
    recommendedPackage: "Pro ($3,499)",
    demoHref: "/demo/pro",
    imageSrc: "https://img.b2bpic.net/free-photo/flat-lay-black-arrows-blue-background-with-copy-space_23-2148459908.jpg",
    features: [
      { name: "Before & After Slider", tag: "Gallery", description: "Drag handle comparison for renovation work." },
      { name: "Tilted Photo Marquee", tag: "Motion", description: "Dual-row continuous visual strip." },
      { name: "SEO & Speed Engine", tag: "Growth", description: "Fast load score & schema markup." },
    ],
  },
  {
    id: "enterprise",
    niche: "E-Commerce Flagship",
    clientName: "Velorn Goods",
    tagline: "Full custom client dashboard, video ad campaigns & mobile app integration.",
    recommendedPackage: "Pro ($3,499)",
    demoHref: "/demo/pro",
    imageSrc: "https://img.b2bpic.net/free-photo/male-worker-holding-smartphone-with-horizontal-green-screen-business-office-young-adult-working-with-blank-chroma-key-isolated-template-with-mockup-background-mobile-phone-display_482257-40952.jpg",
    features: [
      { name: "Monthly AI Video Ads", tag: "Commercials", description: "Fresh monthly promo ad suite." },
      { name: "Owner Control Suite", tag: "Software", description: "Custom admin dashboard built-in." },
      { name: "iOS & Android Apps", tag: "Mobile", description: "Dedicated mobile application builds." },
    ],
  },
];

type DemoPreviewSectionProps = {
  tag?: string;
  title?: string;
  description?: string;
  ariaLabel?: string;
  className?: string;
};

export default function DemoPreviewSection({
  tag = "03 / Client Demo Previews",
  title = "See How Features Integrate Into Client Websites",
  description = "Select a client industry below to explore how 3D motion, video marquees, before-and-after sliders, and high-contrast expandable buttons integrate seamlessly into a live production site.",
  ariaLabel,
  className,
}: DemoPreviewSectionProps) {
  const reduce = useReducedMotion() ?? false;
  const kit = useKitMotion();
  const [activeId, setActiveId] = useState<string>("hospitality");
  const activeDemo = CLIENT_DEMOS.find((d) => d.id === activeId) ?? CLIENT_DEMOS[0];
  const words = title ? title.split(/\s+/) : [];

  return (
    <section
      aria-label={ariaLabel ?? title ?? "Client Demo Previews & Feature Integration"}
      className={cn("relative py-[var(--section-space)] text-foreground overflow-hidden", className)}
    >
      <div className="kit-glass mx-auto flex w-[var(--container)] flex-col p-[1.375rem] lg:p-[clamp(2rem,3vw,3rem)]">
        
        {/* Clickable Section Tag Button */}
        <div className="flex items-center gap-[0.875rem]">
          <a
            href="#pricing"
            className="group inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 font-mono text-[length:var(--text-label)] uppercase leading-[1.5] text-foreground transition-all hover:border-accent hover:bg-card/80 focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer"
          >
            <span className="size-2 rounded-full bg-accent animate-pulse" />
            <span>{tag}</span>
            <span className="text-muted-foreground group-hover:text-accent font-sans">→</span>
          </a>
        </div>

        {/* Section Header */}
        <div className="mt-[1.75rem] lg:mt-[2.5rem]">
          <div className="flex min-w-0 flex-col gap-[1.5rem] lg:flex-row lg:items-end lg:justify-between lg:gap-[3rem]">
            <h2 className="max-w-[14em] text-balance text-[length:var(--text-h2)] font-semibold leading-[1.1] [overflow-wrap:anywhere]">
              {words.map((word, i) => (
                <Fragment key={i}>
                  <div className="-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-bottom">
                    <motion.div
                      initial={reduce ? false : { y: "110%" }}
                      whileInView={{ y: "0%" }}
                      viewport={{ once: true }}
                      transition={{ duration: kit.base, ease: kit.ease, delay: i * 0.04 }}
                      className="inline-block"
                    >
                      {word}
                    </motion.div>
                  </div>
                  {i < words.length - 1 && " "}
                </Fragment>
              ))}
            </h2>

            {description && (
              <motion.p
                initial={reduce ? false : { opacity: 0, y: "1rem" }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: kit.base, ease: kit.ease, delay: 0.2 }}
                className="max-w-[36rem] text-balance text-[length:var(--text-body)] leading-[1.5] text-muted-foreground"
              >
                {description}
              </motion.p>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <ButtonExpand
              variant="primary"
              text="Explore Launch Demo ($1,999)"
              href="/demo/launch"
            />
            <ButtonExpand
              variant="secondary"
              text="Explore Pro Demo ($3,499)"
              href="/demo/pro"
            />
          </div>
        </div>

        {/* Client Niche Navigation Tabs */}
        <div className="mt-[2rem] flex flex-wrap gap-2.5 border-b border-border/80 pb-4">
          {CLIENT_DEMOS.map((demo) => {
            const isActive = demo.id === activeId;
            return (
              <button
                key={demo.id}
                type="button"
                onClick={() => setActiveId(demo.id)}
                className={cn(
                  "group inline-flex items-center gap-2.5 rounded-full px-4 py-2 font-mono text-[length:var(--text-label)] uppercase tracking-wider transition-all cursor-pointer",
                  isActive
                    ? "border border-accent bg-accent/20 text-accent font-semibold shadow-sm"
                    : "border border-border/60 bg-card/60 text-muted-foreground hover:border-accent/60 hover:text-foreground"
                )}
              >
                <span className={cn("size-2 rounded-full", isActive ? "bg-accent" : "bg-muted-foreground/50")} />
                <span>{demo.niche}</span>
                <span className="font-sans text-[11px] opacity-80">({demo.recommendedPackage})</span>
              </button>
            );
          })}
        </div>

        {/* Active Client Demo Interactive Viewport */}
        <motion.div
          key={activeDemo.id}
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: kit.base, ease: kit.ease }}
          className="kit-card relative mt-[1.5rem] overflow-hidden rounded-2xl border border-border/80 bg-card/90 p-[clamp(1.25rem,2.5vw,2rem)] text-foreground shadow-xl"
        >
          {/* Top Browser Bar Mockup */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/80 pb-4 mb-6">
            <div className="flex items-center gap-2">
              <span className="size-3 rounded-full bg-accent/40 inline-block" />
              <span className="size-3 rounded-full bg-accent/20 inline-block" />
              <span className="size-3 rounded-full bg-accent/20 inline-block" />
              <span className="ml-2 font-mono text-[length:var(--text-label)] text-muted-foreground">
                https://client-demo.{activeDemo.id}.caseyconsolidatedmedia.com
              </span>
            </div>
            <span className="rounded-full border border-accent/40 bg-accent/10 px-3 py-1 font-mono text-[length:var(--text-label)] uppercase text-accent font-semibold">
              Recommended: {activeDemo.recommendedPackage}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Demo Description & Integrated Features */}
            <div className="lg:col-span-6 flex flex-col justify-between h-full">
              <div>
                <span className="font-mono text-[length:var(--text-label)] uppercase text-accent tracking-widest font-semibold">
                  Client Template Mockup
                </span>
                <h3 className="mt-2 text-[length:var(--text-h3)] font-semibold text-foreground leading-tight">
                  {activeDemo.clientName}
                </h3>
                <p className="mt-3 text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
                  {activeDemo.tagline}
                </p>

                <div className="mt-6 flex flex-col gap-3">
                  <p className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground tracking-wider">
                    Key Integrated Features:
                  </p>
                  {activeDemo.features.map((feat, f) => (
                    <div
                      key={f}
                      className="flex items-start justify-between rounded-xl border border-border/60 bg-card/50 p-3.5 backdrop-blur-sm"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-foreground text-sm">{feat.name}</span>
                          <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] text-accent font-semibold uppercase">
                            {feat.tag}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-muted-foreground">{feat.description}</p>
                      </div>
                      <span className="text-accent text-sm font-bold">✓</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3 pt-4 border-t border-border/80">
                <ButtonExpand
                  variant="primary"
                  text={`Open Interactive ${activeDemo.recommendedPackage} Demo`}
                  href={activeDemo.demoHref}
                />
                <ButtonExpand
                  variant="secondary"
                  text="Select Package & Lock Pricing"
                  href="#pricing"
                />
              </div>
            </div>

            {/* Visual Media Preview Canvas */}
            <div className="lg:col-span-6 relative">
              <div className="group relative overflow-hidden rounded-xl border border-border/80 bg-card shadow-lg">
                <img
                  src={activeDemo.imageSrc}
                  alt={`${activeDemo.clientName} demo site preview`}
                  loading="lazy"
                  className="w-full h-[320px] sm:h-[380px] object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/40 to-transparent flex flex-col justify-end p-6">
                  <p className="font-mono text-[length:var(--text-label)] uppercase text-accent font-semibold tracking-wider">
                    ⚡ Live Interactive Template
                  </p>
                  <p className="text-foreground font-medium text-sm mt-1">
                    Click to test drive the live demo site with real components & animations
                  </p>
                  <div className="mt-4">
                    <ButtonExpand
                      variant="primary"
                      text="Launch Live Demo Portal"
                      href={activeDemo.demoHref}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
