import { Fragment } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import ButtonExpand from "@/components/buttons/ButtonExpand";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Spec = { label: string; value: string };

type Plan = {
  title: string;
  description?: string;
  price?: string;
  period?: string;
  specs?: Spec[];
  demoHref?: string;
  button?: { text: string; href: string };
};

type PricingScopeColumnsProps = {
  tag?: string;
  title?: string;
  description?: string;
  items?: Plan[];
  ariaLabel?: string;
  className?: string;
};

const PricingScopeColumns = ({
  tag = "09 / Packages",
  title = "Website Packages & Payment Plans",
  description = "Select the package level that fits your business goals. All plans include 1-time payment options ($1,999 / $3,499), 12 or 24 monthly flex payment options ($167/mo or $84/mo for Launch; $292/mo or $146/mo for Pro), and our 100% Money-Back On-Time Delivery Guarantee.",
  items = [
    {
      title: "Launch",
      description: "Launch Website Package — Complete modern web platform, mobile app foundation, and video ads ready in 7 days.",
      price: "$1,999",
      period: "1-Time Payment or Monthly Flex Plan",
      specs: [
        { label: "Web Platform", value: "Custom Fast Website" },
        { label: "Mobile Apps", value: "Responsive Web & Mobile" },
        { label: "Video Ads", value: "Promotional Video Included" },
        { label: "1-Time Option", value: "$1,999 Pay Once" },
        { label: "Monthly Flex Option", value: "12 or 24 Monthly Payments" },
        { label: "Turnaround", value: "7 Days Guaranteed" },
        { label: "Guarantee", value: "100% Money Back If Late" },
        { label: "Code Review", value: "100% Human Reviewed" },
        { label: "Consultation", value: "Call with Zach Included" },
      ],
      demoHref: "/demo/launch",
      button: { text: "Book Launch Consultation", href: "#contact" },
    },
    {
      title: "Pro",
      description: "Pro Website Package — Custom UI/3D elements, native iOS/Android mobile apps, and monthly video ad campaigns.",
      price: "$3,499",
      period: "1-Time Payment or Monthly Flex Plan",
      specs: [
        { label: "Web Platform", value: "Custom 3D & Motion Website" },
        { label: "Mobile Apps", value: "Native iOS & Android Apps" },
        { label: "Video Ads", value: "Monthly Video Ad Suite" },
        { label: "1-Time Option", value: "$3,499 Pay Once" },
        { label: "Monthly Flex Option", value: "12 or 24 Monthly Payments" },
        { label: "Turnaround", value: "7 Days Guaranteed" },
        { label: "Guarantee", value: "100% Money Back If Late" },
        { label: "Code Review", value: "100% Human Reviewed" },
        { label: "Consultation", value: "Strategy Session Included" },
      ],
      demoHref: "/demo/pro",
      button: { text: "Book Pro Consultation", href: "#contact" },
    },
  ],
  ariaLabel,
  className,
}: PricingScopeColumnsProps) => {
  const reduce = useReducedMotion() ?? false;
  const kit = useKitMotion();
  const words = title ? title.split(/\s+/) : [];

  return (
    <section
      aria-label={ariaLabel ?? title ?? "Pricing"}
      className={cn("relative py-[var(--section-space)] text-foreground", className)}
    >
      <div className="kit-glass mx-auto flex w-[var(--container)] flex-col p-[1.375rem] lg:p-[clamp(2rem,3vw,3rem)]">
        
        {/* Clickable Section Tag Button */}
        <div className="flex items-center gap-[0.875rem]">
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 font-mono text-[length:var(--text-label)] uppercase leading-[1.5] text-foreground transition-all hover:border-accent hover:bg-card/80 focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer"
          >
            <span className="size-2 rounded-full bg-accent" />
            <span>{tag}</span>
            <span className="text-muted-foreground group-hover:text-accent font-sans">→</span>
          </a>
        </div>

        <div className="mt-[1.75rem] lg:mt-[2.5rem]">
          <div className="flex min-w-0 flex-col gap-[1.5rem] lg:flex-row lg:items-end lg:justify-between lg:gap-[3rem]">
            <h2 className="max-w-[12em] text-balance text-[length:var(--text-h2)] [overflow-wrap:anywhere]">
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
                className="max-w-[40rem] text-balance text-[length:var(--text-body)] leading-[1.5] text-muted-foreground"
              >
                {description}
              </motion.p>
            )}
          </div>
        </div>

        <ul className={cn("mt-[clamp(1.5rem,3vw,3rem)] grid grid-cols-1 gap-[1rem]", items.length === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3")}>
          {items.map((item, index) => {
            const priceDisplay = item.price || (index === 0 ? "$1,999" : "$3,499");
            const periodDisplay = item.period || "One-Time Payment or Monthly Flex Plan";
            const demoHref = item.demoHref || (index === 0 ? "/demo/launch" : "/demo/pro");

            return (
              <motion.li
                key={index}
                initial={reduce ? false : "hide"}
                whileInView="show"
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                className="h-full"
              >
                <motion.div
                  variants={{
                    hide: { clipPath: "inset(100% 0% 0% 0%)" },
                    show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: kit.slow, ease: kit.ease, delay: index * 0.08 } },
                  }}
                  className="kit-card flex h-full flex-col p-[clamp(1.25rem,1.8vw,1.75rem)] border border-border/80 hover:border-accent/60 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-balance text-[length:var(--text-h3)] font-semibold leading-[1.1]">{item.title}</h3>
                    <span className="rounded-full bg-accent/20 px-3 py-1 font-mono text-xs uppercase font-semibold text-accent">
                      Package
                    </span>
                  </div>

                  {item.description && (
                    <p className="mt-[0.75rem] text-sm leading-[1.5] text-muted-foreground">{item.description}</p>
                  )}

                  {/* Prominent Price Tag - Always Visible */}
                  <div className="mt-[1.5rem] rounded-xl border border-accent/30 bg-accent/10 p-4 text-center">
                    <p className="text-[length:var(--text-h2)] font-bold leading-[1] text-accent tracking-[var(--heading-tracking)]">
                      {priceDisplay}
                    </p>
                    <p className="mt-1 font-mono text-[length:var(--text-label)] uppercase leading-[1.5] text-muted-foreground">
                      {periodDisplay}
                    </p>
                  </div>

                  {/* Clickable Info Specs Elements */}
                  {item.specs && item.specs.length > 0 && (
                    <ul className="mt-[1.5rem] flex flex-col gap-[0.75rem] border-t border-border pt-[1.25rem]">
                      {item.specs.map((spec, s) => (
                        <li key={s}>
                          <a
                            href={demoHref}
                            className="group flex items-center justify-between rounded-lg border border-border/40 bg-card/60 p-2.5 transition-all hover:border-accent/80 hover:bg-card focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer"
                          >
                            <span className="font-mono text-xs uppercase text-muted-foreground group-hover:text-foreground">
                              {spec.label}
                            </span>
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs font-medium text-foreground group-hover:text-accent">
                                {spec.value}
                              </span>
                              <span className="text-xs text-muted-foreground group-hover:text-accent group-hover:translate-x-0.5 transition-transform">
                                →
                              </span>
                            </div>
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Component 4: Expand Button Action Controls */}
                  <div className="mt-auto pt-[1.75rem] flex flex-col gap-3">
                    {item.button && (
                      <ButtonExpand
                        variant="primary"
                        text={item.button.text}
                        href={item.button.href}
                        className="w-full justify-between"
                      />
                    )}
                    <ButtonExpand
                      variant="secondary"
                      text="View Demo Site"
                      href={demoHref}
                      className="w-full justify-between"
                    />
                  </div>
                </motion.div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default PricingScopeColumns;
