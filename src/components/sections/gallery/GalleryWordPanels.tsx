import { useEffect, useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import HorizontalScrollSection from "@/components/animation/HorizontalScrollSection";
import ImageScrollParallax from "@/components/animation/ImageScrollParallax";
import { useKitMotion, type KitMotion } from "@/components/kit/kitMotion";
import BeforeAfterSplitSlider from "@/components/library/osmo/gallery/BeforeAfterSplitSlider";
import MosaicScrollReveal, { type MosaicImage } from "@/components/showcase/MosaicScrollReveal";
import ButtonExpand from "@/components/buttons/ButtonExpand";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Work = { title: string; category: string; description?: string; imageSrc: string; imageAlt?: string; href?: string };

type GalleryWordPanelsProps = {
  label?: string;
  title?: string;
  items?: Work[];
  ariaLabel?: string;
  className?: string;
};

const COPIES = 4;

const DEFAULT_ITEMS: Work[] = [
  {
    title: "Dashboard",
    category: "Web Application",
    description: "Custom owner dashboard view built for real-time operation tracking, analytics, and business management.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NkGq2Xr63YrKNj3R7eQd9Hbo1E/site/791a8898-d906-4808-8a0f-f34a3d86b112.webp?_wi=1",
    imageAlt: "Executive dashboard interface showcase",
    href: "/demo/pro"
  },
  {
    title: "Mobile App",
    category: "iOS & Android",
    description: "High-speed mobile app interface with formatted content boxes, client booking links, and seamless touch navigation.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NkGq2Xr63YrKNj3R7eQd9Hbo1E/site/88149443-0bfc-4e33-b4be-806ee87301a0.webp?_wi=1",
    imageAlt: "Mobile application interface showcase with formatted content boxes",
    href: "/demo/max"
  },
  {
    title: "Payment Plans",
    category: "Launch & Pro Tiers",
    description: "Launch & Pro plans featuring 1-time payment options and a 100% money-back guarantee if not delivered on time in 7 days.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NkGq2Xr63YrKNj3R7eQd9Hbo1E/site/4458b096-7c9c-4f73-a518-7340fb2fff39.webp",
    imageAlt: "Launch and Pro payment plans with 100% money back guarantee",
    href: "#pricing"
  },
  {
    title: "Video Ads",
    category: "Commercial Campaigns",
    description: "Cinematic promotional video assets crafted for high-converting social media and digital ad campaigns.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NkGq2Xr63YrKNj3R7eQd9Hbo1E/site/d51014d7-19f6-4ed3-9d08-557fd95459c0.webp?_wi=1",
    imageAlt: "Commercial video ads production showcase",
    href: "#contact"
  }
];

const MOSAIC_IMAGES: MosaicImage[] = [
  {
    src: "https://img.b2bpic.net/free-photo/headphones-with-microphone-call-center-office-desk_482257-125977.jpg",
    alt: "Headphones with microphone on call center office desk",
    title: "Web Platforms",
    href: "/demo/pro"
  },
  {
    src: "https://img.b2bpic.net/free-photo/ui-ux-representations-with-smartphone_23-2150201868.jpg",
    alt: "Ui and ux representations with smartphone",
    title: "Mobile Solutions",
    href: "/demo/max"
  },
  {
    src: "https://img.b2bpic.net/free-photo/still-life-graphic-design-office_23-2151345398.jpg",
    alt: "Still life of graphic design office",
    title: "Launch Tier ($1999)",
    href: "/demo/launch"
  },
  {
    src: "https://img.b2bpic.net/free-photo/online-startup-business_53876-101275.jpg",
    alt: "Online startup business",
    title: "Pro Tier ($3499)",
    href: "/demo/pro"
  },
  {
    src: "https://img.b2bpic.net/free-photo/close-up-accounting-sales-statistics-computer-display_482257-122982.jpg",
    alt: "Close up of accounting sales statistics on computer display",
    title: "Max Tier",
    href: "/demo/max"
  },
  {
    src: "https://img.b2bpic.net/free-photo/press-reporter-fallowing-leads-case_23-2149579746.jpg",
    alt: "Press reporter fallowing leads in a case",
    title: "Video Ads",
    href: "#contact"
  },
  {
    src: "https://img.b2bpic.net/free-photo/male-programmer-coding-laptop_482257-87912.jpg",
    alt: "Male programmer coding on laptop",
    title: "7-Day Delivery Guarantee",
    href: "#pricing"
  }
];

function Header({ label, title, kit, reduce }: { label: string; title: string; kit: KitMotion; reduce: boolean | null }) {
  const words = title.trim().split(/\s+/).filter(Boolean);
  const steps = Math.max(1, label.length);
  const typed = steps * 0.02;
  return (
    <div className="flex flex-col gap-[1.5rem] lg:flex-row lg:items-end lg:justify-between lg:gap-[var(--gap)]">
      <div className="flex min-w-0 flex-col gap-[1.25rem] lg:gap-[1.75rem]">
        {label && (
          <motion.a
            href="#pricing"
            initial={reduce ? false : { clipPath: "inset(0 100% 0 0)" }}
            whileInView={{ clipPath: "inset(0 0% 0 0)" }}
            viewport={{ once: true }}
            transition={{ duration: typed, ease: (t: number) => Math.floor(t * steps) / steps }}
            className="group inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 font-mono text-[length:var(--text-label)] uppercase leading-[1.5] text-foreground transition-all hover:border-accent hover:bg-card/80 focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer w-fit"
          >
            <span className="size-2 rounded-full bg-accent" />
            <span>{label}</span>
            <span className="text-muted-foreground group-hover:text-accent font-sans">→</span>
          </motion.a>
        )}
        {words.length > 0 && (
          <h2 aria-label={title} className="max-w-[14em] text-balance text-[length:var(--text-h2)] leading-none tracking-[-0.045em]">
            {words.map((word, i) => (
              <div key={i} aria-hidden="true" className="mr-[0.25em] -mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-top last:mr-0">
                <motion.div
                  initial={reduce ? false : { y: "110%" }}
                  whileInView={{ y: "0%" }}
                  viewport={{ once: true }}
                  transition={{ duration: kit.slow, ease: kit.ease, delay: typed * 0.5 + i * 0.04 }}
                >
                  {word}
                </motion.div>
              </div>
            ))}
          </h2>
        )}
      </div>

      <div className="shrink-0">
        <ButtonExpand variant="accent" text="View All Package Demos" href="#pricing" />
      </div>
    </div>
  );
}

function Panel({ item, index, total, x, kit, reduce }: { item: Work; index: number; total: number; x: MotionValue<number>; kit: KitMotion; reduce: boolean | null }) {
  const rowRef = useRef<HTMLDivElement>(null);
  const geo = useRef({ base: 0, width: 1, view: 1 });
  const red = index % 2 === 1;
  const dir = index % 2 === 0 ? 1 : -1;

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const measure = () => {
      const rect = row.getBoundingClientRect();
      geo.current = { base: rect.left - x.get(), width: rect.width || 1, view: window.innerWidth || 1 };
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(row);
    return () => observer.disconnect();
  }, [x]);

  const offset = (v: number) => {
    const { base, width, view } = geo.current;
    return base + v + width / 2 - view / 2;
  };
  const wordX = useTransform(x, (v) => -offset(v) * 0.4 * dir);
  const wordOpacity = useTransform(x, (v) => 0.15 + 0.85 * Math.max(0, 1 - Math.abs(offset(v)) / (geo.current.view * 0.5)));

  const number = String(index + 1).padStart(2, "0");
  const count = String(total).padStart(2, "0");

  const href = item.href || "#contact";

  return (
    <article className="h-[max(20rem,calc(100svh-30rem))] w-[100vw] px-[var(--gutter)] lg:h-[max(24rem,calc(100svh-18rem))]">
      <a
        href={href}
        className={cn(
          "group relative flex flex-col size-full overflow-hidden p-[var(--gutter)] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer",
          red ? "border border-accent bg-[var(--accent-glass)] text-accent-foreground backdrop-blur-[10px] lg:backdrop-blur-[16px] hover:border-accent" : "kit-glass hover:border-border",
        )}
      >
        <div className="flex items-start justify-between gap-6 font-mono text-[length:var(--text-label)] uppercase leading-[1.5]">
          <p className="min-w-0 truncate font-semibold">
            {number} / {item.category}
          </p>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-accent/20 px-2 py-0.5 text-xs text-accent font-semibold group-hover:bg-accent group-hover:text-black transition-colors">
              Interactive Demo
            </span>
            <p className="whitespace-nowrap">
              {number} / {count}
            </p>
          </div>
        </div>

        <div
          ref={rowRef}
          aria-hidden="true"
          className="relative flex items-center overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] my-auto"
        >
          <motion.div
            style={reduce ? undefined : { x: wordX, opacity: wordOpacity }}
            className="absolute left-1/2 top-1/2 flex w-max -translate-x-1/2 -translate-y-1/2 items-center gap-[0.22em] whitespace-nowrap text-[length:min(clamp(4.5rem,16vw,16rem),24svh)] leading-none tracking-[-0.065em] will-change-transform"
          >
            {Array.from({ length: COPIES }, (_, i) => (
              <div key={i} className="flex items-center gap-[0.22em]">
                <p>{item.title}</p>
                <div className="size-[0.13em] rounded-full bg-current" />
              </div>
            ))}
          </motion.div>
        </div>

        <div className="relative z-10 flex items-end justify-between gap-[var(--gap)]">
          <motion.div initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.2 }} className="w-[clamp(8.5rem,17vw,16rem)] shrink-0 overflow-hidden rounded-lg">
            <motion.div
              variants={reduce ? undefined : { hidden: { clipPath: "inset(100% 0 0 0)" }, shown: { clipPath: "inset(0% 0 0 0)" } }}
              transition={{ duration: kit.slow, ease: kit.ease }}
            >
              <motion.div variants={reduce ? undefined : { hidden: { scale: 1.08 }, shown: { scale: 1 } }} transition={{ duration: kit.slow, ease: kit.ease }}>
                <ImageScrollParallax imageSrc={item.imageSrc} imageAlt={item.imageAlt ?? item.title} strength={0.1} className="rounded-lg transition-transform duration-500 group-hover:scale-105" />
              </motion.div>
            </motion.div>
          </motion.div>
          {item.description && (
            <div className="flex flex-col gap-2 max-w-[25rem]">
              <p className="text-balance text-[length:var(--text-small)] leading-[1.5] opacity-90 lg:text-[length:var(--text-body)] group-hover:opacity-100">{item.description}</p>
              <div className="inline-flex items-center gap-1 font-mono text-xs text-accent font-semibold">
                <span>View project & pricing</span>
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </div>
            </div>
          )}
        </div>
      </a>
    </article>
  );
}

export default function GalleryWordPanels({
  label = "03 / Gallery Showcase",
  title = "Everything you see is ours.",
  items = DEFAULT_ITEMS,
  ariaLabel,
  className,
}: GalleryWordPanelsProps) {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const x = useMotionValue(0);

  return (
    <section aria-label={ariaLabel ?? "Selected work"} className={cn("relative overflow-x-clip text-foreground py-[var(--section-space)]", className)}>
      {/* Component 5: Mosaic Scroll Reveal */}
      <div className="mb-12">
        <MosaicScrollReveal
          images={MOSAIC_IMAGES}
          lines={["CASEY CONSOLIDATED", "MEDIA GALLERY"]}
          ariaLabel="Casey Consolidated Media Mosaic Gallery"
        />
      </div>

      {/* Component 2: Before After Split Slider */}
      <div className="mx-auto w-[var(--container)] mb-16 flex flex-col items-center gap-6">
        <div className="flex flex-col items-center text-center gap-2">
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 font-mono text-xs uppercase tracking-wider text-accent transition-all hover:border-accent"
          >
            <span className="size-2 rounded-full bg-accent animate-pulse" />
            <span>Interactive Comparison Slider</span>
            <span>→</span>
          </a>
          <h3 className="font-mono text-[length:var(--text-h3)] font-semibold text-foreground">
            Before & After Website Transformation
          </h3>
          <p className="text-muted-foreground text-sm max-w-lg">
            Drag the handle below to see how Casey Consolidated Media elevates legacy websites into high-converting digital platforms.
          </p>
        </div>

        <BeforeAfterSplitSlider
          beforeLabel="Outdated Bad Website"
          afterLabel="Casey Consolidated Media Build"
          beforeNode={
            <div className="relative size-full bg-[#000080] p-6 text-white font-mono flex flex-col justify-between overflow-hidden select-none border-4 border-red-500">
              <div className="bg-[#c0c0c0] text-black p-2 border-2 border-white flex justify-between items-center text-xs">
                <span className="font-bold">⚠️ OUTDATED BAD SITE — NOT MOBILE OPTIMIZED</span>
                <span className="text-red-700 underline cursor-pointer">[X] CLOSE</span>
              </div>
              <div className="my-auto text-center space-y-4">
                <div className="bg-yellow-300 text-black font-bold p-1 border border-black text-xs animate-pulse">
                  *** WELCOME TO MY WEBPAGE! BEST VIEWED AT 800x600 IN NETSCAPE NAVIGATOR ***
                </div>
                <h4 className="text-2xl lg:text-3xl font-extrabold text-yellow-400 font-serif tracking-widest drop-shadow-[2px_2px_0px_#ff0000]">
                  OUTDATED UNPROFESSIONAL WEBSITE
                </h4>
                <p className="text-xs text-red-200 max-w-md mx-auto">
                  Slow loading times • Broken links • No security (HTTP) • Bad layout alignment • Zero mobile support • Outdated design
                </p>
                <div className="flex justify-center items-center gap-4 text-xs">
                  <button type="button" className="bg-[#c0c0c0] text-black border-2 border-b-black border-r-black border-t-white border-l-white px-3 py-1 font-bold">
                    CLICK HERE TO ENTER!
                  </button>
                  <span className="border border-dashed border-red-400 p-1 text-[10px] text-yellow-200">
                    [X] image_error_404.jpg
                  </span>
                </div>
              </div>
              <div className="bg-black/60 p-2 text-[11px] text-gray-300 text-center border-t border-gray-500">
                Visitor Counter • Copyright 1999 All Rights Reserved
              </div>
            </div>
          }
          afterNode={
            <div className="relative size-full bg-slate-950 p-6 text-foreground font-sans flex flex-col justify-between overflow-hidden select-none border border-accent/40 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-900/30 via-slate-950 to-slate-950">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="size-6 rounded-full bg-black border border-accent/60 flex items-center justify-center font-bold text-accent text-xs">C</div>
                  <span className="font-mono text-xs uppercase tracking-wider text-accent font-semibold">Casey Consolidated Media</span>
                </div>
                <span className="rounded-full bg-accent/20 text-accent text-[11px] font-mono px-2.5 py-0.5 border border-accent/30 flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-accent animate-ping" />
                  60 FPS Ultra Performance
                </span>
              </div>
              <div className="my-auto space-y-3 max-w-lg">
                <span className="inline-block rounded-md bg-accent/10 text-accent font-mono text-xs px-2 py-1 border border-accent/20">
                  Custom Next-Gen Web Architecture
                </span>
                <h4 className="text-2xl lg:text-3xl font-bold tracking-tight text-white leading-tight">
                  Cinematic, High-Converting Web Platforms & Apps
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed">
                  100% human-reviewed code • Mobile-first responsive • Lightning fast 7-day delivery • Integrated 3D showcases & video ads.
                </p>
                <div className="flex items-center gap-3 pt-1">
                  <a href="#contact" className="rounded-full bg-accent text-black font-semibold text-xs px-4 py-2 flex items-center gap-2 shadow-lg shadow-accent/20 hover:scale-105 transition-transform">
                    <span>Book Consultation Call</span>
                    <span>→</span>
                  </a>
                  <span className="text-xs font-mono text-slate-400">100% On-Time Guarantee</span>
                </div>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-slate-800 text-xs font-mono text-slate-400">
                <span>7-Day Turnaround Guarantee</span>
                <span>100% Human Reviewed Code</span>
              </div>
            </div>
          }
        />
      </div>

      {/* Horizontal Word Panels */}
      <HorizontalScrollSection
        compact
        progress={false}
        x={x}
        header={<Header label={label} title={title} kit={kit} reduce={reduce} />}
        headerClassName="w-[var(--container)] max-w-none px-0"
        trackClassName="gap-0 px-0 md:gap-0"
        className="py-0"
      >
        {items.map((item, index) => (
          <Panel key={index} item={item} index={index} total={items.length} x={x} kit={kit} reduce={reduce} />
        ))}
      </HorizontalScrollSection>
    </section>
  );
}
