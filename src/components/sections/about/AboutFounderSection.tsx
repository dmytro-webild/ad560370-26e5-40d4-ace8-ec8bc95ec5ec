import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { MapPin, Globe, Twitter, Instagram, Facebook, Youtube, Mail, Video } from "lucide-react";
import { useKitMotion } from "@/components/kit/kitMotion";
import ButtonExpand from "@/components/buttons/ButtonExpand";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type AboutFounderSectionProps = {
  tag?: string;
  title?: string;
  founderName?: string;
  founderRole?: string;
  bio?: string[];
  photoSrc?: string;
  photoAlt?: string;
  ariaLabel?: string;
  className?: string;
};

const SOCIAL_LINKS = [
  { name: "Instagram", icon: Instagram, href: "https://www.instagram.com/caseycreationsmedia/", badge: "Showcase" },
  { name: "Facebook", icon: Facebook, href: "https://www.facebook.com/CaseyConsolidatedMedia", badge: "Community" },
  { name: "YouTube", icon: Youtube, href: "https://www.youtube.com/@caseyconsolidatedmedia", badge: "Video Ads" },
  { name: "TikTok", icon: Video, href: "https://www.tiktok.com/@caseyconsolidatedmedia", badge: "Shorts" },
  { name: "X", icon: Twitter, href: "https://x.com/CCMediaCreation", badge: "Updates" },
  { name: "Google Maps", icon: MapPin, href: "https://www.google.com/maps?cid=3380308532185065019", badge: "Google Verified" },
];

export default function AboutFounderSection({
  tag = "03 / About Founder",
  title = "Everything About Zach Casey & Casey Consolidated Media",
  founderName = "Zach Casey",
  founderRole = "Founder & CEO, Casey Consolidated Media",
  bio = [
    "Plenty of good local businesses are held back by outdated, slow websites and ineffective marketing. At Casey Consolidated Media, founder Zach Casey bridges the gap by delivering custom web platforms, mobile apps, and video ads with transparent 1-time payment packages and a guaranteed 7-day turnaround.",
    "Every line of code and visual asset is 100% human-reviewed, ensuring high performance, responsive mobile compatibility, and seamless client integration. If we don't deliver your completed project on time, you receive a 100% money-back guarantee."
  ],
  photoSrc = "https://img.b2bpic.net/free-photo/african-american-it-engineer-programming-binary-code-interface-using-css-html-script-encryption-computer-male-freelancer-coding-security-server-with-software-developer-application_482257-49186.jpg",
  photoAlt = "African american it engineer programming binary code interface, using css html script and encryption on computer. Male f",
  ariaLabel,
  className,
}: AboutFounderSectionProps) {
  const reduce = !!useReducedMotion();
  const { ease, slow } = useKitMotion();
  const words = title.trim().split(/\s+/);

  return (
    <section
      aria-label={ariaLabel ?? title}
      className={cn("relative py-[var(--section-space)] text-foreground", className)}
    >
      <div className="kit-glass mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)] p-[1.375rem] lg:p-[clamp(2rem,3.5vw,3.5rem)]">
        
        {/* Section Header Tag */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 font-mono text-[length:var(--text-label)] uppercase leading-[1.5] text-foreground transition-all hover:border-accent hover:bg-card/80 focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer"
          >
            <span className="size-2 rounded-full bg-accent" />
            <span>{tag}</span>
            <span className="text-muted-foreground group-hover:text-accent font-sans">→</span>
          </a>

          <div className="flex items-center gap-2 font-mono text-xs uppercase text-muted-foreground">
            <Globe className="size-3.5 text-accent" />
            <span>CaseyConsolidated LLC</span>
          </div>
        </div>

        {/* Section Content Layout */}
        <div className="grid gap-[clamp(1.5rem,3vw,3rem)] lg:grid-cols-12 lg:items-center">
          
          {/* Founder Photo & Visual Card */}
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: slow, ease }}
            className="lg:col-span-5 relative group"
          >
            <div className="kit-card relative overflow-hidden border border-border/80 p-3 shadow-xl">
              <div className="relative h-[380px] w-full overflow-hidden">
                <Media
                  src={photoSrc}
                  alt={photoAlt}
                  className="h-full w-full object-cover rounded-[var(--radius-image)] transition-all duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent pointer-events-none" />
              </div>
              
              <div className="absolute bottom-6 left-6 right-6 flex flex-col gap-1">
                <span className="font-mono text-xs uppercase font-semibold text-accent tracking-wider">
                  Founder Profile
                </span>
                <h3 className="text-xl font-bold text-foreground">{founderName}</h3>
                <p className="text-xs text-muted-foreground">{founderRole}</p>
              </div>
            </div>
          </motion.div>

          {/* Founder Story & Bio */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <h2 aria-label={title} className="flex max-w-[14em] flex-wrap gap-x-[0.25em] text-[length:var(--text-h2)] font-normal tracking-[-0.045em] leading-[1]">
              {words.map((word, i) => (
                <span key={`${word}-${i}`} className="inline-block">
                  {word}
                </span>
              ))}
            </h2>

            <div className="flex flex-col gap-4 text-[length:var(--text-body)] leading-[1.5] text-muted-foreground">
              {bio.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Quick Consultation & Direct Links */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <ButtonExpand
                variant="primary"
                text="Book Consultation Call with Zach"
                href="#contact"
              />
              <a
                href="mailto:zachcasey@caseyconsolidatedmedia.com"
                className="group inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/50 px-4 py-2.5 font-mono text-xs text-foreground transition-all hover:border-accent hover:bg-card"
              >
                <Mail className="size-4 text-accent group-hover:scale-110 transition-transform" />
                <span className="truncate">zachcasey@caseyconsolidatedmedia.com</span>
              </a>
            </div>

          </div>

        </div>

        {/* Business Profile, Google Maps & Connected Social Media Platforms */}
        <div className="border-t border-border/60 pt-6">
          <div className="mb-4 flex flex-col gap-1">
            <span className="font-mono text-xs uppercase tracking-wider text-accent font-semibold">
              Verified Profiles & Networks
            </span>
            <h3 className="text-lg font-semibold text-foreground">
              Connected Social Media Platforms & Google Maps Profile
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {SOCIAL_LINKS.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group kit-card flex flex-col items-start gap-2 border border-border/60 p-3.5 transition-all hover:border-accent hover:bg-card/80 focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer"
                >
                  <div className="flex w-full items-center justify-between">
                    <Icon className="size-5 text-accent transition-transform group-hover:scale-110" />
                    <span className="font-mono text-[10px] uppercase text-muted-foreground group-hover:text-foreground">
                      {link.badge}
                    </span>
                  </div>
                  <span className="text-xs font-medium text-foreground group-hover:text-accent transition-colors truncate w-full">
                    {link.name}
                  </span>
                </a>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}

