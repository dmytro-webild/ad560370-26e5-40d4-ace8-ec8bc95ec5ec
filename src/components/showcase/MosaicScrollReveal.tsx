"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

gsap.registerPlugin(ScrollTrigger);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type MosaicImage = { src: string; alt: string; href?: string; title?: string };

export type MosaicScrollRevealProps = {
  images: MosaicImage[];
  lines: [string, string];
  ariaLabel?: string;
  className?: string;
};

const MosaicScrollReveal = ({ images, lines, ariaLabel = "Photo mosaic reveal", className }: MosaicScrollRevealProps) => {
  const rootRef = useRef<HTMLElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  const collageRef = useRef<HTMLDivElement>(null);
  const featuredRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const camera = cameraRef.current;
    const collage = collageRef.current;
    const featured = featuredRef.current;
    const headline = headlineRef.current;
    if (!root || !camera || !collage || !featured || !headline) return;
    const sweepLines = [...headline.querySelectorAll<HTMLElement>("[data-line]")];

    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: () => `+=${root.clientHeight - camera.clientHeight}`,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
      timeline.fromTo(collage, { "--mosaic-scale": 1 }, { "--mosaic-scale": 0.5, duration: 0.752, ease: "none" }, 0);
      timeline.fromTo(
        sweepLines,
        {
          backgroundPosition: "100% 0%",
          filter: () => `blur(${getComputedStyle(root).getPropertyValue("--mosaic-sweep-blur").trim()})`,
        },
        { backgroundPosition: "0% 0%", filter: "blur(0px)", duration: 0.32, stagger: 0.1, ease: "none" },
        0.18,
      );
      timeline.fromTo(featured, { "--mosaic-shade": 0 }, { "--mosaic-shade": 0.35, duration: 0.26, ease: "none" }, 0.18);
    }, root);

    return () => context.revert();
  }, []);

  // Ensure 7 images
  const safeImages = images.length >= 7 ? images : [
    ...images,
    ...Array(7 - images.length).fill(images[0] || { src: "", alt: "" })
  ];

  const [pool, loungers, bay, featuredImage, garden, bedroom, ocean] = safeImages;

  const renderCard = (img: MosaicImage, extraClasses: string = "") => {
    const cardContent = (
      <>
        <img src={img.src} alt={img.alt} loading="lazy" decoding="async" className="absolute inset-0 block size-full max-w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        {img.title && (
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-2 text-center text-xs font-mono text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            {img.title}
          </div>
        )}
      </>
    );

    if (img.href) {
      return (
        <a href={img.href} className={cn("group relative w-full overflow-clip rounded-[var(--radius-card)] bg-card border border-border focus:outline-none focus:ring-2 focus:ring-accent", extraClasses)}>
          {cardContent}
        </a>
      );
    }
    return (
      <div className={cn("group relative w-full overflow-clip rounded-[var(--radius-card)] bg-card border border-border", extraClasses)}>
        {cardContent}
      </div>
    );
  };

  return (
    <section
      ref={rootRef}
      aria-label={ariaLabel}
      className={cn(
        "relative m-0 h-[200svh] bg-background p-0 [--mosaic-gap:0.5rem] [--mosaic-headline-color:#ffffff] [--mosaic-radius:0] [--mosaic-sweep-blur:3px] [--mosaic-sweep-color-1:#ffffff] [--mosaic-sweep-color-2:#e4e4e7] [--mosaic-sweep-color-3:#a1a1aa] [--mosaic-sweep-color-4:#71717a] [--mosaic-sweep-color-5:#3f3f46] min-[880px]:[--mosaic-gap:0.875rem]",
        className,
      )}
    >
      <div ref={cameraRef} className="sticky top-0 flex h-svh items-center justify-center overflow-clip [container-type:inline-size]">
        <div
          ref={collageRef}
          className="absolute bottom-1/2 flex w-full grow flex-col gap-[var(--mosaic-gap)] [--mosaic-scale:1] [transform:translateY(50%)_scale(calc(1_+_(1_-_var(--mosaic-scale))_*_0.4))] min-[880px]:[transform:translateY(50%)]"
        >
          <div className="flex h-[calc(25svh-var(--mosaic-gap))] items-stretch justify-center gap-[var(--mosaic-gap)]">
            {renderCard(pool)}
            {renderCard(loungers)}
          </div>
          <div className="flex items-stretch justify-center gap-[var(--mosaic-gap)]">
            <div className="relative w-full overflow-clip rounded-[var(--radius-card)] bg-card border border-border">
              <img
                src={bay.src}
                alt={bay.alt}
                loading="lazy"
                decoding="async"
                className="absolute inset-y-0 left-1/2 right-auto block h-full w-[calc((50cqw-var(--mosaic-gap)*2)*var(--mosaic-scale))] max-w-none object-cover [transform:translateX(-50%)]"
              />
            </div>
            <div
              ref={featuredRef}
              className="relative h-[calc(100svh*var(--mosaic-scale))] w-[calc(100%*var(--mosaic-scale))] flex-none overflow-clip rounded-[var(--radius-card)] bg-card border border-border after:pointer-events-none after:absolute after:inset-0 after:bg-black after:opacity-[var(--mosaic-shade,0)] after:content-['']"
            >
              <img src={featuredImage.src} alt={featuredImage.alt} loading="eager" decoding="async" className="absolute inset-0 block size-full max-w-full object-cover" />
            </div>
            <div className="relative w-full overflow-clip rounded-[var(--radius-card)] bg-card border border-border">
              <img
                src={garden.src}
                alt={garden.alt}
                loading="lazy"
                decoding="async"
                className="absolute inset-y-0 left-1/2 right-auto block h-full w-[calc((50cqw-var(--mosaic-gap)*2)*var(--mosaic-scale))] max-w-none object-cover [transform:translateX(-50%)]"
              />
            </div>
          </div>
          <div className="flex h-[calc(25svh-var(--mosaic-gap))] items-stretch justify-center gap-[var(--mosaic-gap)]">
            {renderCard(bedroom)}
            {renderCard(ocean)}
          </div>
        </div>

        <div ref={headlineRef} className="pointer-events-none z-10 px-6 text-center">
          <h3 className="flex flex-col items-center justify-center font-mono text-[length:var(--text-h2)] font-semibold uppercase tracking-[0.05em]">
            <span
              data-line
              className="bg-[linear-gradient(90deg,var(--mosaic-headline-color)_0%,var(--mosaic-headline-color)_40%,var(--mosaic-sweep-color-1)_48%,var(--mosaic-sweep-color-2)_52%,var(--mosaic-sweep-color-3)_56%,var(--mosaic-sweep-color-4)_60%,var(--mosaic-sweep-color-5)_65%,transparent_75%)] bg-[length:240%_100%] bg-clip-text text-transparent"
            >
              {lines[0]}
            </span>
            <span
              data-line
              className="bg-[linear-gradient(90deg,var(--mosaic-headline-color)_0%,var(--mosaic-headline-color)_40%,var(--mosaic-sweep-color-1)_48%,var(--mosaic-sweep-color-2)_52%,var(--mosaic-sweep-color-3)_56%,var(--mosaic-sweep-color-4)_60%,var(--mosaic-sweep-color-5)_65%,transparent_75%)] bg-[length:240%_100%] bg-clip-text text-transparent"
            >
              {lines[1]}
            </span>
          </h3>
        </div>
      </div>
    </section>
  );
};

export default MosaicScrollReveal;
