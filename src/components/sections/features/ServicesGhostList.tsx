import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import ButtonExpand from "@/components/buttons/ButtonExpand";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Service = { title: string; description?: string; button?: { text: string; href: string } };

type ServicesGhostListProps = {
  tag?: string;
  items?: Service[];
  description?: string;
  ariaLabel?: string;
  className?: string;
};

const ServiceRow = ({ item, index }: { item: Service; index: number }) => {
  const ref = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const solid = useTransform(scrollYProgress, [0.3, 0.45, 0.55, 0.7], [0.3, 1, 1, 0.3], { clamp: true });
  const detail = useTransform(scrollYProgress, [0.36, 0.46, 0.54, 0.64], [0.6, 1, 1, 0.6], { clamp: true });
  const rise = useTransform(detail, [0, 1], ["0.5rem", "0rem"]);

  const href = item.button?.href || "#pricing";

  return (
    <li ref={ref} className="border-b border-foreground/15 py-[clamp(1rem,1.7vw,1.5rem)]">
      <a
        href={href}
        className="group block rounded-xl p-3 transition-all hover:bg-card/80 hover:border hover:border-accent/40 focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer"
      >
        <div className="flex items-baseline justify-between gap-[clamp(0.75rem,1.4vw,1.25rem)]">
          <div className="flex items-baseline gap-[clamp(0.75rem,1.4vw,1.25rem)]">
            <p className="w-[2ch] shrink-0 font-mono text-[length:var(--text-label)] leading-[1.15] text-accent font-semibold">{String(index + 1).padStart(2, "0")}</p>
            <motion.h3
              style={reduce ? undefined : { opacity: solid }}
              className="min-w-0 text-[length:min(var(--text-h1),11cqi)] leading-[1.05] tracking-[-0.06em] [overflow-wrap:anywhere] group-hover:text-accent transition-colors"
            >
              {item.title}
            </motion.h3>
          </div>
          <span className="font-mono text-xs text-muted-foreground group-hover:text-accent group-hover:translate-x-1 transition-all">
            Explore →
          </span>
        </div>
        {(item.description || item.button) && (
          <motion.div
            style={reduce ? undefined : { opacity: detail, y: rise }}
            className="mt-3 flex flex-col items-start gap-4 pl-[calc(2ch+clamp(0.75rem,1.4vw,1.25rem))] lg:flex-row lg:items-baseline lg:justify-between lg:gap-[var(--gap)]"
          >
            {item.description && <p className="max-w-[30em] text-[length:var(--text-body)] leading-[1.45] text-muted-foreground group-hover:text-foreground transition-colors">{item.description}</p>}
            {item.button && (
              <div className="shrink-0 pt-1">
                <ButtonExpand variant="accent" text={item.button.text} href={item.button.href} />
              </div>
            )}
          </motion.div>
        )}
      </a>
    </li>
  );
};

const ServicesGhostList = ({
  tag = "02 / Services",
  items = [
    { title: "Websites", description: "Clean, fast websites planned, reviewed, tested, and approved by a person." },
    { title: "Mobile Apps", description: "Apps for iPhone and Android for modern growing businesses." },
    { title: "Video Ads", description: "New video ads made with AI tools plus human editing every month." },
    {
      title: "Human Review",
      description: "Every deliverable is 100% human-reviewed and tested before launch.",
      button: {
        text: "View pricing",
        href: "#pricing"
      }
    }
  ],
  description = "Clean, fast websites, apps, and video ads for growing businesses.",
  ariaLabel,
  className,
}: ServicesGhostListProps) => {
  const reduce = useReducedMotion();
  const typing = (tag?.length ?? 0) * 0.02;

  return (
    <section
      aria-label={ariaLabel ?? tag ?? "Services"}
      className={cn("relative py-[var(--section-space)] text-foreground", className)}
    >
      <div className="kit-glass mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)] p-[1.375rem] lg:p-[clamp(2rem,3.5vw,3.5rem)]">
        {tag && (
          <div className="flex flex-wrap items-center gap-x-[14px] gap-y-1">
            <a
              href="#pricing"
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 font-mono text-[length:var(--text-label)] uppercase leading-[1.5] text-foreground transition-all hover:border-accent hover:bg-card/80 focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer"
            >
              <span className="size-2 rounded-full bg-accent" />
              <motion.span
                initial={reduce ? false : { clipPath: "inset(0 100% 0 0)" }}
                whileInView={{ clipPath: "inset(0 0% 0 0)" }}
                viewport={{ once: true }}
                transition={{ duration: typing, ease: "linear" }}
              >
                {tag}
              </motion.span>
              <span className="text-muted-foreground group-hover:text-accent font-sans">→</span>
            </a>
          </div>
        )}
        <div className="flex flex-col gap-[clamp(1.5rem,3vw,2.5rem)]">
          <ul className="border-t border-foreground/15 [container-type:inline-size]">
            {items.map((item, index) => (
              <ServiceRow key={index} item={item} index={index} />
            ))}
          </ul>
          {description && (
            <a
              href="#pricing"
              className="group flex max-w-[32em] items-center justify-between rounded-lg border border-border/40 bg-card/40 p-3 transition-all hover:border-accent hover:bg-card focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer"
            >
              <p className="text-[length:var(--text-body)] leading-[1.45] text-muted-foreground group-hover:text-foreground">{description}</p>
              <span className="font-mono text-xs text-accent font-semibold ml-4 shrink-0">View Packages →</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
};

export default ServicesGhostList;
