"use client";

import { useRef, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import useMenuDialog from "@/components/kit/useMenuDialog";

type NavItem = { name: string; href: string };

type NavbarMenuPillProps = {
  brand?: string;
  logoSrc?: string;
  mark?: string;
  navItems?: NavItem[];
  contact?: { text: string; href: string };
  menuText?: string;
  closeText?: string;
};

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

const NavbarMenuPill = ({
  brand = "Ostra",
  logoSrc,
  mark,
  navItems = [
    { name: "Studio", href: "#about" },
    { name: "Work", href: "#gallery" },
    { name: "Services", href: "#services" },
    { name: "Pricing", href: "#pricing" },
    { name: "Contact", href: "#contact" },
  ],
  contact = { text: "hello@ostra.studio", href: "mailto:hello@ostra.studio" },
  menuText = "Menu",
  closeText = "Close",
}: NavbarMenuPillProps) => {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const hidden = useRef(false);
  const y = useMotionValue("0%");
  const { scrollY } = useScroll();
  useMenuDialog(open, panelRef, () => setOpen(false));

  useMotionValueEvent(scrollY, "change", () => {
    // Keep top-left logo and persistent menu visible at all times
    if (hidden.current) {
      hidden.current = false;
      animate(y, "0%", { duration: reduce ? 0 : 0.4, ease: EXPO_OUT });
    }
  });

  return (
    <>
      <motion.nav
        aria-label="Main"
        style={{ y: "0%" }}
        className={`fixed inset-x-0 top-0 flex items-center justify-between py-[1.25rem] pl-[0.75rem] pr-[1.25rem] text-foreground lg:pl-[1.5rem] ${open ? "z-[56]" : "z-50"}`}
      >
        <a href="#" className="flex min-w-0 items-center gap-[0.625rem] group" aria-label={`${brand} Home`}>
          {/* Defined Black & Silver Persistent Top-Left Spinning C Logo */}
          <div className="flex size-[2.65rem] shrink-0 items-center justify-center rounded-full bg-slate-100 border-2 border-slate-300 shadow-md ring-2 ring-black/20 [perspective:600px] overflow-hidden transition-transform duration-300 group-hover:scale-105">
            {logoSrc ? (
              <img src={logoSrc} alt="" loading="eager" decoding="async" className="size-[1.35rem] object-contain animate-[spin_10s_linear_infinite]" />
            ) : (
              <motion.div
                animate={{ rotateY: 360 }}
                transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
                className="relative flex items-center justify-center size-[1.5rem] [transform-style:preserve-3d]"
              >
                {/* Front Black C Symbol */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="size-full fill-black drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)] [backface-visibility:hidden]"
                >
                  <path d="M16.5 8.5 C15.2 6.9 13.2 6 11 6 C6.6 6 3 9.6 3 14 C3 18.4 6.6 22 11 22 C13.2 22 15.2 21.1 16.5 19.5 C17 18.9 16.5 18 15.6 18 C15.1 18 14.7 18.2 14.4 18.5 C13.5 19.4 12.3 20 11 20 C7.7 20 5 17.3 5 14 C5 10.7 7.7 8 11 8 C12.3 8 13.5 8.6 14.4 9.5 C14.7 9.8 15.1 10 15.6 10 C16.5 10 17 9.1 16.5 8.5 Z" />
                </svg>
                {/* Back Black C Symbol - Double Sided */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="size-full fill-black drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)] absolute inset-0 [transform:rotateY(180deg)] [backface-visibility:hidden]"
                >
                  <path d="M16.5 8.5 C15.2 6.9 13.2 6 11 6 C6.6 6 3 9.6 3 14 C3 18.4 6.6 22 11 22 C13.2 22 15.2 21.1 16.5 19.5 C17 18.9 16.5 18 15.6 18 C15.1 18 14.7 18.2 14.4 18.5 C13.5 19.4 12.3 20 11 20 C7.7 20 5 17.3 5 14 C5 10.7 7.7 8 11 8 C12.3 8 13.5 8.6 14.4 9.5 C14.7 9.8 15.1 10 15.6 10 C16.5 10 17 9.1 16.5 8.5 Z" />
                </svg>
              </motion.div>
            )}
          </div>
          <div className="flex items-start">
            <p className="truncate text-[length:var(--text-body)] font-semibold leading-[1.3] tracking-[-0.025em]">{brand}</p>
            {mark && <p className="text-[length:var(--text-label)] leading-none text-accent">{mark}</p>}
          </div>
        </a>

        <button
          type="button"
          aria-expanded={open}
          aria-label={open ? closeText : menuText}
          onClick={() => setOpen((value) => !value)}
          className="flex h-[2.75rem] shrink-0 items-center justify-center gap-[0.5625rem] rounded-full border border-foreground px-[1.0625rem] transition-colors duration-300 hover:bg-foreground hover:text-background"
        >
          <div aria-hidden="true" className="grid font-mono text-[length:var(--text-label)] uppercase leading-none">
            <p className={`col-start-1 row-start-1 transition-opacity duration-300 ${open ? "opacity-0" : "opacity-100"}`}>{menuText}</p>
            <p className={`col-start-1 row-start-1 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}>{closeText}</p>
          </div>
          <div aria-hidden="true" className="relative h-[0.5rem] w-[1.125rem]">
            <div className={`absolute left-0 h-px w-full bg-current transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] ${open ? "top-1/2 rotate-45" : "top-0"}`} />
            <div className={`absolute left-0 h-px w-full bg-current transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] ${open ? "top-1/2 -rotate-45" : "bottom-0"}`} />
          </div>
        </button>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            key="sheet"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={menuText}
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.8, ease: EXPO_OUT }}
            className="fixed inset-0 z-[55] flex flex-col bg-background px-[var(--gutter)] pb-[clamp(1.5rem,4svh,2.5rem)] pt-[clamp(6.5rem,16svh,9rem)] text-foreground"
          >
            <ul className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(0.25rem,1svh,0.75rem)] overflow-y-auto">
              {navItems.map((item, i) => (
                <li key={`${i}-${item.href}`} className="border-b border-border pb-[clamp(0.25rem,1svh,0.75rem)]">
                  <a href={item.href} onClick={() => setOpen(false)} className="group flex items-start gap-[clamp(0.75rem,2vw,1.5rem)]">
                    <p className="pt-[0.6em] font-mono text-[length:var(--text-label)] text-muted-foreground">{String(i + 1).padStart(2, "0")}</p>
                    <div className="overflow-hidden pb-[0.15em] -mb-[0.15em]">
                      <motion.p
                        initial={reduce ? false : { y: "110%" }}
                        animate={{ y: "0%" }}
                        transition={{ duration: 1, ease: EXPO_OUT, delay: 0.2 + i * 0.06 }}
                        className="text-[length:var(--text-h2)] leading-none tracking-[-0.045em] [overflow-wrap:anywhere] transition-colors duration-300 group-hover:text-accent"
                      >
                        {item.name}
                      </motion.p>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
            {contact && (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: EXPO_OUT, delay: 0.4 }}
                className="mx-auto mt-auto flex w-[var(--container)] justify-between gap-[1rem] pt-[2rem] font-mono text-[length:var(--text-label)] uppercase"
              >
                <a href={contact.href} className="btn-link normal-case">
                  {contact.text}
                </a>
                <p className="text-muted-foreground">{brand}</p>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default NavbarMenuPill;
