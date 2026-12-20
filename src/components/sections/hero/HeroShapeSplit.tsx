import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import GrainTitle from "@/components/kit/GrainTitle";
import ButtonExpand from "@/components/buttons/ButtonExpand";
import TiltedMarqueeRows from "@/components/showcase/TiltedMarqueeRows";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Button = { text: string; href: string };

type HeroShapeSplitProps = {
  tag?: string;
  title?: string;
  description?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  scrollLabel?: string;
  introDelay?: number;
  ariaLabel?: string;
  className?: string;
};

const HERO_MARQUEE_ITEMS = [
  {
    title: "Web Platforms",
    imageSrc: "https://img.b2bpic.net/free-photo/training-study-knowledge-e-learning-concept_53876-120707.jpg",
    alt: "Training Study Knowledge E-learning Concept",
    href: "#pricing"
  },
  {
    title: "Mobile Apps",
    imageSrc: "https://img.b2bpic.net/free-photo/businessman-checking-stock-market-online_53876-163988.jpg",
    alt: "Businessman checking stock market online",
    href: "#services"
  },
  {
    title: "Video Ads",
    imageSrc: "https://img.b2bpic.net/free-photo/african-american-filmmaker-man-works-professional-video-shoot_482257-116618.jpg",
    alt: "African american filmmaker man works on a professional video shoot",
    href: "#gallery"
  },
  {
    title: "Launch Tier ($1,999)",
    imageSrc: "https://img.b2bpic.net/free-photo/top-view-statistics-presentation-with-pie-chart_23-2149023803.jpg",
    alt: "Top view of statistics presentation with pie chart",
    href: "/demo/launch"
  },
  {
    title: "Pro Tier ($3,499)",
    imageSrc: "https://img.b2bpic.net/free-photo/woman-entrepreneur-using-computer-tablet-checking-statistic-datas-business-start-up-office_482257-2400.jpg",
    alt: "Woman entrepreneur using computer and tablet checking statistic datas in business start-up office",
    href: "/demo/pro"
  },
  {
    title: "Max Tier",
    imageSrc: "https://img.b2bpic.net/free-photo/side-view-woman-posing-cube_23-2149448560.jpg",
    alt: "Side view woman posing on cube",
    href: "/demo/max"
  },
  {
    title: "7-Day Delivery",
    imageSrc: "https://img.b2bpic.net/free-photo/time-smartphone-screen_53876-16162.jpg",
    alt: "Time on a smartphone screen",
    href: "#pricing"
  },
  {
    title: "100% On-Time Guarantee",
    imageSrc: "https://img.b2bpic.net/free-photo/female-african-american-young-entrepreneur-looking-revenue-statistics-data-laptop-screen-accountant-analyzing-diagrams-computer-home-office-remote-bookkeeping-service_482257-48386.jpg",
    alt: "Female african american young entrepreneur looking at revenue statistics data on laptop screen. Accountant analyzing dia",
    href: "#pricing"
  },
  {
    title: "1-Time Payment",
    imageSrc: "https://img.b2bpic.net/free-photo/contactless-cashless-payment-through-qr-code-mobile-banking_53876-101160.jpg",
    alt: "Contactless and cashless payment through qr code and mobile banking",
    href: "#pricing"
  },
  {
    title: "Human Code Review",
    imageSrc: "https://img.b2bpic.net/free-photo/close-up-still-life-hard-exams_23-2149314080.jpg",
    alt: "Close up on still life of hard exams",
    href: "#contact"
  },
  {
    title: "Consultation Calls",
    imageSrc: "https://img.b2bpic.net/free-photo/woman-talking-her-long-distance-lover_23-2149289472.jpg",
    alt: "Woman talking to her long distance lover",
    href: "#contact"
  },
  {
    title: "Client Portal",
    imageSrc: "https://img.b2bpic.net/free-photo/desktop-pc-wooden-desk-showcases-infographics-client-reach-data_482257-126876.jpg",
    alt: "Desktop PC on the wooden desk showcases infographics and client reach data",
    href: "/demo/pro"
  }
];

const HeroShapeSplit = ({
  tag = "00 / Intro",
  title = "Casey Consolidated Media",
  description = "See your site before you pay. We build clean, fast websites, mobile apps, and video ads for ambitious businesses.",
  primaryButton = { text: "See Free Mockup", href: "#pricing" },
  secondaryButton = { text: "Our Services", href: "#services" },
  scrollLabel = "Scroll to discover",
  introDelay = 0,
  ariaLabel,
  className,
}: HeroShapeSplitProps) => {
  const reduce = useReducedMotion();
  const { slow } = useKitMotion();
  const [go, setGo] = useState(introDelay <= 0);
  const mainTitleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (go) return;
    const start = () => setGo(true);
    const fallback = window.setTimeout(start, (introDelay + 1.5) * 1000);
    window.addEventListener("kit:intro", start);
    return () => {
      window.clearTimeout(fallback);
      window.removeEventListener("kit:intro", start);
    };
  }, [go, introDelay]);

  return (
    <section
      aria-label={ariaLabel ?? "Intro"}
      className={cn("relative overflow-x-clip text-foreground", className)}
    >
      <div className="relative min-h-svh overflow-hidden">
        <div className="relative mx-auto flex min-h-svh w-[var(--container)] flex-col justify-between pb-[clamp(3rem,8svh,5rem)] pt-[clamp(6.5rem,15svh,10rem)] lg:pt-[clamp(7rem,17svh,10rem)]">
          
          <div className="relative z-10 flex flex-col items-start lg:w-3/5 lg:pr-[var(--gap)]">
            {/* Clickable Info Badge Button */}
            <motion.a
              href="#services"
              initial={reduce ? false : { opacity: 0, y: -10 }}
              animate={go ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.5 }}
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-1.5 backdrop-blur-md transition-all hover:border-accent hover:bg-card focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer"
            >
              <span className="size-2 rounded-full bg-accent animate-pulse" />
              <span className="font-mono text-[length:var(--text-label)] uppercase tracking-wider text-foreground">
                {tag}
              </span>
              <span className="font-mono text-xs text-muted-foreground group-hover:text-accent transition-colors">
                →
              </span>
            </motion.a>

            {/* Particle Dust Title Effect on Main Headline */}
            <div className="relative mt-[1.5rem] lg:mt-[2rem] w-full min-h-[4.5rem]">
              <h1
                ref={mainTitleRef}
                className="text-[length:calc(var(--text-h1)*0.85)] font-bold text-foreground leading-[1.05]"
              >
                {title}
              </h1>
              <GrainTitle titleRef={mainTitleRef} text={title} />
            </div>

            {/* Clickable Info Description Card */}
            {description && (
              <motion.a
                href="#pricing"
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={go ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: slow, delay: 0.12 }}
                className="group mt-[1.25rem] block max-w-[34rem] rounded-xl border border-border/60 bg-card/50 p-4 backdrop-blur-sm transition-all hover:border-accent/60 hover:bg-card/80 focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer lg:mt-[1.5rem]"
              >
                <p className="text-[length:var(--text-body)] leading-[1.5] tracking-[-0.025em] text-muted-foreground group-hover:text-foreground transition-colors">
                  {description}
                </p>
                <div className="mt-2 flex items-center gap-1 font-mono text-xs font-semibold text-accent opacity-90 group-hover:opacity-100">
                  <span>Explore packages & pricing</span>
                  <span>→</span>
                </div>
              </motion.a>
            )}

            {/* Component 4: Expand Button Style */}
            {(primaryButton || secondaryButton) && (
              <div className="mt-[1.75rem] flex w-full flex-wrap gap-4 lg:mt-[2.25rem]">
                {primaryButton && (
                  <ButtonExpand
                    variant="primary"
                    text={primaryButton.text}
                    href={primaryButton.href}
                  />
                )}
                {secondaryButton && (
                  <ButtonExpand
                    variant="secondary"
                    text={secondaryButton.text}
                    href={secondaryButton.href}
                  />
                )}
              </div>
            )}
          </div>

          {/* Component 1: Tilted Photo Marquee Rows */}
          <div className="mt-8 w-full lg:mt-12">
            <TiltedMarqueeRows
              items={HERO_MARQUEE_ITEMS}
              durations={[80, 60, 95]}
              ariaLabel="Casey Consolidated Media Showcase Marquee"
            />
          </div>

          {/* Clickable Scroll Indicator Button */}
          {scrollLabel && (
            <motion.a
              href="#services"
              initial={reduce ? false : { opacity: 0 }}
              animate={go ? { opacity: 1 } : undefined}
              transition={{ duration: slow, delay: 0.5 }}
              className="mt-6 inline-flex items-center gap-[0.75rem] rounded-full border border-border/40 bg-card/40 px-4 py-2 font-mono text-[length:var(--text-label)] uppercase leading-[1.5] text-muted-foreground transition-all hover:border-accent hover:text-foreground hover:bg-card focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer self-start lg:flex"
            >
              <svg aria-hidden="true" viewBox="0 0 12 12" fill="none" className="size-[0.75rem]">
                <path d="M6 1.5v9M2.5 7L6 10.5 9.5 7" stroke="currentColor" strokeWidth="1" />
              </svg>
              <span className="whitespace-nowrap">{scrollLabel}</span>
            </motion.a>
          )}

        </div>
      </div>
    </section>
  );
};

export default HeroShapeSplit;
