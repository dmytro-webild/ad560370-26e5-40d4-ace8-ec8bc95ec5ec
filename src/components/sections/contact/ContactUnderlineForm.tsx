import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import { useSiteForm } from "@/components/kit/submitForm";
import ButtonExpand from "@/components/buttons/ButtonExpand";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Field = { name: string; label: string; type?: "text" | "email" | "tel" | "textarea"; placeholder?: string; required?: boolean };

type ContactUnderlineFormProps = {
  title?: string;
  fields?: Field[];
  servicesLabel?: string;
  services?: string[];
  button?: { text: string };
  successText?: string;
  sendingText?: string;
  errorText?: string;
  ariaLabel?: string;
  className?: string;
};

const ContactUnderlineForm = ({
  title = "Book a Consultation Call with Zach Casey.",
  fields = [
    { name: "name", label: "Your Name", placeholder: "Zach Casey", required: true },
    { name: "email", label: "Your Email", type: "email", placeholder: "zachcasey@caseyconsolidatedmedia.com", required: true },
    { name: "phone", label: "Phone Number", type: "tel", placeholder: "720-772-7517" },
    { name: "message", label: "Project Details & Goals", type: "textarea", placeholder: "Tell us about your business goals or preferred consultation time.", required: true },
  ],
  servicesLabel = "Select Service",
  services = ["Custom Website", "Mobile App", "Video Ads", "Full Package Consultation"],
  button = { text: "Book Consultation Call" },
  successText = "Sent, thank you",
  sendingText = "Sending...",
  errorText = "Not sent, please try again",
  ariaLabel,
  className,
}: ContactUnderlineFormProps) => {
  const reduce = !!useReducedMotion();
  const live = !reduce;
  const { ease, base, slow } = useKitMotion();
  const [active, setActive] = useState(0);
  const form = useSiteForm();
  const words = title.trim().split(/\s+/);
  const rise = (i: number) => ({ hidden: { opacity: 0, y: 24 }, shown: { opacity: 1, y: 0, transition: { duration: slow * 0.7, ease, delay: 0.1 + i * 0.06 } } });
  const wipe = (i: number) => ({ hidden: { clipPath: "inset(0 100% 0 0)" }, shown: { clipPath: "inset(0 0% 0 0)", transition: { duration: slow, ease, delay: 0.15 + i * 0.06 } } });

  const btnText = form.sent ? successText : form.sending ? sendingText : form.failed ? errorText : button.text;

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="kit-glass mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)] p-[1.375rem] lg:p-[clamp(2rem,3.5vw,3.5rem)]">
        <motion.h2
          aria-label={title}
          initial={live ? "hidden" : false}
          whileInView="shown"
          viewport={{ once: true, amount: 0.5 }}
          className="flex max-w-[14em] flex-wrap gap-x-[0.25em] text-[length:var(--text-h1)] font-bold tracking-tight"
        >
          {words.map((word, i) => (
            <div key={`${word}-${i}`} aria-hidden="true" className="overflow-hidden pb-[0.15em] -mb-[0.15em]">
              <motion.div variants={{ hidden: { y: "110%" }, shown: { y: "0%", transition: { duration: slow, ease, delay: i * 0.04 } } }} className="whitespace-nowrap">
                {word}
              </motion.div>
            </div>
          ))}
        </motion.h2>

        <div className="grid gap-[clamp(1.5rem,3vw,3rem)] lg:grid-cols-12 lg:gap-[var(--gap)]">
          <motion.form
            onSubmit={form.onSubmit}
            initial={live ? "hidden" : false}
            whileInView="shown"
            viewport={{ once: true }}
            className="flex flex-col gap-[clamp(1.5rem,2.4vw,2rem)] lg:col-span-8"
          >
            {form.honeypot}
            {fields.map((field, i) => (
              <motion.label key={field.name} variants={rise(i)} className="group flex flex-col gap-[0.75rem]">
                <p className="font-mono text-[length:var(--text-label)] uppercase leading-[1.2] tracking-[var(--label-tracking)] text-muted-foreground group-focus-within:text-accent">
                  {field.required ? `${field.label} *` : field.label}
                </p>
                {field.type === "textarea" ? (
                  <textarea
                    name={field.name}
                    placeholder={field.placeholder}
                    required={field.required}
                    rows={3}
                    className="w-full resize-none bg-transparent pb-[0.75rem] text-[length:var(--text-body-lg)] leading-[1.3] tracking-[-0.03em] text-foreground outline-none placeholder:text-muted-foreground/60"
                  />
                ) : (
                  <input
                    name={field.name}
                    type={field.type ?? "text"}
                    placeholder={field.placeholder}
                    required={field.required}
                    className="w-full bg-transparent pb-[0.75rem] text-[length:var(--text-body-lg)] leading-[1.3] tracking-[-0.03em] text-foreground outline-none placeholder:text-muted-foreground/60"
                  />
                )}
                <motion.div variants={wipe(i)} aria-hidden="true" className="-mt-[0.75rem] h-px w-full bg-input transition-colors duration-300 group-focus-within:bg-accent" />
              </motion.label>
            ))}

            {services.length > 0 && (
              <motion.fieldset
                initial={live ? { opacity: 0, y: 24 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: slow * 0.5, ease }}
                className="flex flex-col gap-[1rem]"
              >
                <legend className="mb-[1rem] font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">{servicesLabel}</legend>
                <div className="flex flex-wrap gap-[0.5rem]">
                  {services.map((service, i) => (
                    <button
                      key={`${service}-${i}`}
                      type="button"
                      aria-pressed={active === i}
                      onClick={() => setActive(i)}
                      className={cn(
                        "min-h-[2.75rem] rounded-full border px-4 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent",
                        active === i ? "border-accent bg-accent text-black font-semibold shadow-md" : "border-border bg-card/60 text-muted-foreground hover:border-accent hover:text-foreground",
                      )}
                      style={{ transitionDuration: `${base * 0.5}s` }}
                    >
                      {service}
                    </button>
                  ))}
                </div>
                <input type="hidden" name="service" value={services[active] ?? ""} />
              </motion.fieldset>
            )}

            {button && (
              <motion.div
                initial={live ? { opacity: 0, y: 24 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: slow * 0.5, ease }}
                className="pt-[0.5rem]"
              >
                <ButtonExpand
                  variant="accent"
                  text={btnText}
                  type="submit"
                  disabled={form.sent || form.sending}
                  className="w-full lg:w-auto min-w-[16rem]"
                />
              </motion.div>
            )}
          </motion.form>

          <div className="flex flex-col gap-6 lg:col-span-4 lg:pl-6 border-t border-border/40 pt-6 lg:border-t-0 lg:border-l lg:pt-0">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-xs uppercase text-accent font-semibold">Direct Contact</span>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Have a urgent request or need a quick answer? Reach out to Zach directly.
              </p>
            </div>
            
            <a
              href="mailto:zachcasey@caseyconsolidatedmedia.com"
              className="group flex flex-col gap-1 rounded-xl border border-border bg-card/60 p-4 transition-all hover:border-accent hover:bg-card focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer"
            >
              <span className="font-mono text-xs uppercase text-muted-foreground">Email Founder</span>
              <span className="text-sm font-medium text-foreground group-hover:text-accent transition-colors truncate">
                zachcasey@caseyconsolidatedmedia.com
              </span>
            </a>

            <a
              href="tel:7207727517"
              className="group flex flex-col gap-1 rounded-xl border border-border bg-card/60 p-4 transition-all hover:border-accent hover:bg-card focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer"
            >
              <span className="font-mono text-xs uppercase text-muted-foreground">Phone</span>
              <span className="text-sm font-medium text-foreground group-hover:text-accent transition-colors">
                +1 (720) 772-7517
              </span>
            </a>

            <div className="flex flex-col gap-2 pt-2 border-t border-border/40">
              <span className="font-mono text-xs uppercase text-accent font-semibold">Business Profile & Socials</span>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href="https://www.instagram.com/caseycreationsmedia/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-lg border border-border/60 bg-card/40 p-2.5 text-xs text-foreground hover:border-accent hover:bg-card transition-all"
                >
                  <span className="text-accent font-mono">📸</span>
                  <span className="truncate">Instagram</span>
                </a>
                <a
                  href="https://www.facebook.com/CaseyConsolidatedMedia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-lg border border-border/60 bg-card/40 p-2.5 text-xs text-foreground hover:border-accent hover:bg-card transition-all"
                >
                  <span className="text-accent font-mono">🌐</span>
                  <span className="truncate">Facebook</span>
                </a>
                <a
                  href="https://www.youtube.com/@caseyconsolidatedmedia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-lg border border-border/60 bg-card/40 p-2.5 text-xs text-foreground hover:border-accent hover:bg-card transition-all"
                >
                  <span className="text-accent font-mono">▶️</span>
                  <span className="truncate">YouTube</span>
                </a>
                <a
                  href="https://www.tiktok.com/@caseyconsolidatedmedia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-lg border border-border/60 bg-card/40 p-2.5 text-xs text-foreground hover:border-accent hover:bg-card transition-all"
                >
                  <span className="text-accent font-mono">🎵</span>
                  <span className="truncate">TikTok</span>
                </a>
                <a
                  href="https://x.com/CCMediaCreation"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-lg border border-border/60 bg-card/40 p-2.5 text-xs text-foreground hover:border-accent hover:bg-card transition-all"
                >
                  <span className="text-accent font-mono">🐦</span>
                  <span className="truncate">X</span>
                </a>
                <a
                  href="https://www.google.com/maps?cid=3380308532185065019"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-lg border border-border/60 bg-card/40 p-2.5 text-xs text-foreground hover:border-accent hover:bg-card transition-all"
                >
                  <span className="text-accent font-mono">📍</span>
                  <span className="truncate">Google Maps</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUnderlineForm;
