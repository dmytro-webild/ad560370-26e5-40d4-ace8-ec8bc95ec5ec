import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Metric = { value: number; prefix?: string; suffix?: string; label: string };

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
  { value: 120, suffix: "+", label: "Launches" },
  { value: 14, label: "Years in practice" },
  { value: 9, label: "Design awards" },
  { value: 38, label: "Founders served" },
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

  return (
    <motion.li
      style={live ? { clipPath: clip } : undefined}
      className="kit-card flex min-w-0 flex-col justify-between gap-[clamp(1rem,2vw,1.75rem)] p-[clamp(0.75rem,1.4vw,1.25rem)] [container-type:inline-size]"
    >
      <p className="sr-only">{String(item.value)}</p>
      <motion.p aria-hidden="true" className="whitespace-nowrap font-mono text-[length:min(var(--text-h2),24cqi)] leading-none tracking-[-0.04em]">
        {live ? shown : settled}
      </motion.p>
      <p className="font-mono text-[length:var(--text-label)] uppercase leading-[1.4] tracking-[var(--label-tracking)] text-muted-foreground text-balance">
        {item.label}
      </p>
    </motion.li>
  );
};

const MetricsPhotoGrow = ({
  tag = "06 / In numbers",
  title = "Fourteen years of sharp ideas.",
  imageSrc = "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1920",
  imageAlt = "",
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
        <div className="flex items-center gap-[0.875rem] font-mono text-[length:var(--text-label)] uppercase leading-[1.5] tracking-[var(--label-tracking)]">
          <motion.p
            variants={{ hidden: { clipPath: "inset(0 100% 0 0)" }, shown: { clipPath: "inset(0 0% 0 0)", transition: { duration: typing * 0.02, ease: (t: number) => Math.min(1, Math.ceil(t * typing) / typing) } } }}
            className="whitespace-nowrap"
          >
            {tag}
          </motion.p>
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

      <div ref={gridRef} className="mt-[clamp(1.5rem,3vw,3rem)] grid gap-[0.75rem] lg:grid-cols-12 lg:gap-[1rem]">
        <motion.div style={live ? { clipPath: frame } : undefined} className="relative aspect-[4/3] overflow-hidden lg:col-span-7 lg:aspect-auto lg:min-h-[clamp(22rem,36vw,32rem)]">
          <motion.div style={live ? { y: drift, scale: settle } : undefined} className="absolute inset-x-0 -top-[10%] h-[120%] will-change-transform">
            <Media src={imageSrc} alt={imageAlt} aria-hidden={imageAlt === ""} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
          </motion.div>
        </motion.div>
        <ul className={cn("grid gap-[0.5rem] lg:col-span-5 lg:gap-[1rem]", items.length > 6 ? "grid-cols-3" : "grid-cols-2")}>
          {items.map((item, index) => (
            <MetricCell key={`${item.label}-${index}`} item={item} index={index} count={items.length} hold={hold} live={live} />
          ))}
        </ul>
      </div>
      </div>
    </section>
  );
};

export default MetricsPhotoGrow;
