import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import WeightShiftHeading from "@/components/showcase/WeightShiftHeading";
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
    title: "Websites",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NkGq2Xr63YrKNj3R7eQd9Hbo1E/site/791a8898-d906-4808-8a0f-f34a3d86b112.webp?_wi=1",
    alt: "Casey Consolidated Media Website Demo",
    href: "#pricing"
  },
  {
    title: "Mobile Apps",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NkGq2Xr63YrKNj3R7eQd9Hbo1E/site/88149443-0bfc-4e33-b4be-806ee87301a0.webp?_wi=1",
    alt: "Mobile App Interface",
    href: "#services"
  },
  {
    title: "Video Ads",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NkGq2Xr63YrKNj3R7eQd9Hbo1E/site/d51014d7-19f6-4ed3-9d08-557fd95459c0.webp?_wi=1",
    alt: "Commercial Video Ad",
    href: "#gallery"
  },
  {
    title: "Launch Package",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NkGq2Xr63YrKNj3R7eQd9Hbo1E/site/b6fb85b4-f352-4207-b3bd-c1b61fba24a1.webp?_wi=1",
    alt: "Launch Package Showcase",
    href: "/demo/launch"
  },
  {
    title: "Pro Package",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NkGq2Xr63YrKNj3R7eQd9Hbo1E/site/791a8898-d906-4808-8a0f-f34a3d86b112.webp?_wi=2",
    alt: "Pro Package Showcase",
    href: "/demo/pro"
  },
  {
    title: "Max Package",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NkGq2Xr63YrKNj3R7eQd9Hbo1E/site/4458b096-7c9c-4f73-a518-7340fb2fff39.webp?_wi=2",
    alt: "Max Package Showcase",
    href: "/demo/max"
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

            {/* Component 3: Weight Shift Heading on Main Headline */}
            <div className="mt-[1.5rem] lg:mt-[2rem] w-full">
              <WeightShiftHeading
                lines={[title]}
                as="h1"
                min={300}
                max={900}
                reach={2.5}
                speed={1.2}
                className="text-[length:calc(var(--text-h1)*0.85)] font-bold text-foreground leading-[1.05]"
              />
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
