import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import Media from "@/components/kit/Media";
import ButtonExpand from "@/components/buttons/ButtonExpand";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Metric = { value: number; prefix?: string; suffix?: string; label: string; href?: string };

type MetricsPhotoGrowProps = {
  tag?: string;
  title?: string;
  imageSrc?: string;
  imageAlt?: string;
  items?: Metric[];
  ariaLabel?: string;
  className?: string;
};

const defaults: Metric[] = [
  { value: 7, suffix: "d", label: "Days to launch", href: "#pricing" },
  { value: 24, suffix: "mo", label: "Payment plan terms", href: "#pricing" },
  { value: 100, suffix: "%", label: "Human reviewed code", href: "#contact" },
  { value: 100, suffix: "%", label: "Money back if not on time", href: "#contact" },
];

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const expoOut = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
const smooth = (t: number) => t * t * (3 - 2 * t);

const formatValue = (value: number, item: Metric) => {
  const decimals = (String(item.value).split(".")[1] ?? "").length;
  return `${item.prefix ?? ""}${value.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${item.suffix ?? ""}`;
};

const MetricCell = ({ item, index, count, hold, live }: { item: Metric; index: number; count: number; hold: MotionValue<number>; live: boolean }) => {
  const stagger = Math.min(0.08, 0.4 / Math.max(count, 1));
  const from = 0.2 + index * stagger;
  const span = 0.35;
  const clip = useTransform(hold, (p) => `inset(${((1 - expoOut(clamp01((p - from) / span))) * 100).toFixed(2)}% 0 0 0)`);
  const shown = useTransform(hold, (p) => {
    const t = clamp01((p - from) / (span + 0.1));
    return formatValue(Math.round(item.value * expoOut(t) * 10 ** 3) / 10 ** 3, item);
  });
  const settled = formatValue(item.value, item);

  const href = item.href || "#contact";

  return (
    <motion.li
      style={live ? { clipPath: clip } : undefined}
      className="h-full"
    >
      <a
        href={href}
        className="group kit-card flex size-full min-w-0 flex-col justify-between gap-[clamp(1rem,2vw,1.75rem)] p-[clamp(1rem,1.6vw,1.5rem)] transition-all hover:border-accent hover:bg-card/90 focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer [container-type:inline-size]"
      >
        <div className="flex items-center justify-between">
          <p className="sr-only">{String(item.value)}</p>
          <motion.p aria-hidden="true" className="whitespace-nowrap font-mono text-[length:min(var(--text-h2),24cqi)] leading-none tracking-[-0.04em] text-accent font-bold group-hover:scale-105 transition-transform">
            {live ? shown : settled}
          </motion.p>
          <span className="font-mono text-xs text-muted-foreground group-hover:text-accent group-hover:translate-x-1 transition-all">
            →
          </span>
        </div>
        <p className="font-mono text-[length:var(--text-label)] uppercase leading-[1.4] tracking-[var(--label-tracking)] text-muted-foreground text-balance group-hover:text-foreground transition-colors">
          {item.label}
        </p>
      </a>
    </motion.li>
  );
};

const MetricsPhotoGrow = ({
  tag = "05 / METRICS",
  title = "From Call to Launch in 7 Days",
  imageSrc = "https://storage.googleapis.com/webild/users/user_3NkGq2Xr63YrKNj3R7eQd9Hbo1E/site/b6fb85b4-f352-4207-b3bd-c1b61fba24a1.webp?_wi=1",
  imageAlt = "The Launch demo website on a laptop in a modern coffee shop",
  items = defaults,
  ariaLabel,
  className,
}: MetricsPhotoGrowProps) => {
  const gridRef = useRef<HTMLDivElement>(null);
  const reduce = !!useReducedMotion();
  const live = !reduce;
  const { ease, slow } = useKitMotion();
  const { scrollYProgress: hold } = useScroll({ target: gridRef, offset: ["start end", "center center"] });
  const { scrollYProgress: pass } = useScroll({ target: gridRef, offset: ["start end", "end start"] });
  const frame = useTransform(hold, (p) => {
    const k = ((1 - smooth(clamp01(p / 0.8))) * 14).toFixed(3);
    return `inset(${k}% ${k}% ${k}% ${k}%)`;
  });
  const settle = useTransform(hold, (p) => 1.14 - 0.14 * smooth(clamp01(p / 0.8)));
  const drift = useTransform(pass, (p) => `${(-7 + 14 * clamp01(p)).toFixed(3)}%`);
  const words = title.trim().split(/\s+/);
  const typing = Array.from(tag).length;

  return (
    <section
      aria-label={ariaLabel ?? title}
      className={cn("relative py-[var(--section-space)] text-foreground", className)}
    >
      <div className="kit-glass mx-auto flex w-[var(--container)] flex-col p-[1.375rem] lg:p-[clamp(2rem,3vw,3rem)]">
        <motion.div
          initial={live ? "hidden" : false}
          whileInView="shown"
          viewport={{ once: true, amount: 0.4 }}
          className="flex flex-col gap-[1.75rem] lg:gap-[2.5rem]"
        >
          <div className="flex items-center justify-between flex-wrap gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 font-mono text-[length:var(--text-label)] uppercase leading-[1.5] text-foreground transition-all hover:border-accent hover:bg-card/80 focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer"
            >
              <span className="size-2 rounded-full bg-accent" />
              <motion.span
                variants={{ hidden: { clipPath: "inset(0 100% 0 0)" }, shown: { clipPath: "inset(0 0% 0 0)", transition: { duration: typing * 0.02, ease: (t: number) => Math.min(1, Math.ceil(t * typing) / typing) } } }}
                className="whitespace-nowrap"
              >
                {tag}
              </motion.span>
              <span className="text-muted-foreground group-hover:text-accent font-sans">→</span>
            </a>

            <ButtonExpand variant="primary" text="Book Discovery Call" href="#contact" />
          </div>

          <h2 aria-label={title} className="flex max-w-[14em] flex-wrap gap-x-[0.25em] text-[length:var(--text-h2)]">
            {words.map((word, i) => (
              <div key={`${word}-${i}`} aria-hidden="true" className="overflow-hidden pb-[0.15em] -mb-[0.15em]">
                <motion.div
                  variants={{ hidden: { y: "110%" }, shown: { y: "0%", transition: { duration: slow, ease, delay: typing * 0.012 + i * 0.04 } } }}
                  className="whitespace-nowrap"
                >
                  {word}
                </motion.div>
              </div>
            ))}
          </h2>
        </motion.div>

        <div ref={gridRef} className="mt-[clamp(2rem,4vw,3.5rem)] flex flex-col gap-[clamp(1.5rem,3vw,3rem)]">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[var(--radius-image)] border border-border">
            <motion.div style={live ? { clipPath: frame } : undefined} className="relative size-full overflow-hidden">
              <motion.div style={live ? { scale: settle, y: drift } : undefined} className="relative size-full">
                <Media src={imageSrc} alt={imageAlt} className="size-full object-cover" />
              </motion.div>
            </motion.div>
          </div>

          <ul className="grid grid-cols-2 gap-[0.75rem] lg:grid-cols-4 lg:gap-[1rem]">
            {items.map((item, index) => (
              <MetricCell key={index} item={item} index={index} count={items.length} hold={hold} live={live} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default MetricsPhotoGrow;
