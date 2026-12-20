import HeroShapeSplit from "@/components/sections/hero/HeroShapeSplit";
import GalleryWordPanels from "@/components/sections/gallery/GalleryWordPanels";
import MetricsPhotoGrow from "@/components/sections/metrics/MetricsPhotoGrow";
import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";

export default function ProDemoPage() {
  return (
    <div className="relative min-h-screen pt-20">
      {/* Demo Top Banner */}
      <div className="bg-accent/10 border-b border-accent/20 py-3 px-4 text-center">
        <p className="font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-wider text-accent">
          ⚡ Interactive Demo Site — Pro Package ($3,499)
        </p>
      </div>

      <div id="demo-hero" data-section="hero">
        <HeroShapeSplit
          tag="Pro Level / Demo Site"
          title="Custom UI Elements & SEO-Focused Performance"
          description="Designed for growth-focused businesses. Features custom motion components, advanced gallery showcases, and priority testing."
          primaryButton={{
            text: "Choose Pro Plan",
            href: "/#contact"
          }}
          secondaryButton={{
            text: "View Work Samples",
            href: "#work"
          }}
          scrollLabel="Scroll to view Pro demo"
          introDelay={0.2}
        />
      </div>

      <div id="work" className="py-[var(--section-space)]">
        <GalleryWordPanels
          label="Pro Portfolio Gallery"
          title="Dynamic work panels with fluid glass overlays."
          items={[
            {
              title: "Interactive UI",
              category: "Custom Components",
              description: "Tailored micro-interactions and smooth scroll triggers engineered for engagement.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NkGq2Xr63YrKNj3R7eQd9Hbo1E/site/791a8898-d906-4808-8a0f-f34a3d86b112.webp?_wi=2",
              imageAlt: "Custom UI component preview"
            },
            {
              title: "SEO Engine",
              category: "Organic Growth",
              description: "Structured metadata, schema markup, and high-score performance optimization.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NkGq2Xr63YrKNj3R7eQd9Hbo1E/site/88149443-0bfc-4e33-b4be-806ee87301a0.webp?_wi=3",
              imageAlt: "SEO optimization preview"
            },
            {
              title: "Video Ads Integration",
              category: "Social Media Campaign",
              description: "High-resolution video embeds with zero impact on page load speed.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NkGq2Xr63YrKNj3R7eQd9Hbo1E/site/d51014d7-19f6-4ed3-9d08-557fd95459c0.webp?_wi=3",
              imageAlt: "Video ads preview"
            }
          ]}
        />
      </div>

      <div id="metrics" className="py-[var(--section-space)]">
        <MetricsPhotoGrow
          tag="Pro Performance Stats"
          title="Engineered for Peak Speeds"
          imageSrc="https://storage.googleapis.com/webild/users/user_3NkGq2Xr63YrKNj3R7eQd9Hbo1E/site/b6fb85b4-f352-4207-b3bd-c1b61fba24a1.webp?_wi=3"
          imageAlt="Pro performance dashboard"
          items={[
            { value: 99, suffix: "%", label: "Lighthouse Score" },
            { value: 2, suffix: "x", label: "Faster Load Times" },
            { value: 100, suffix: "%", label: "Mobile Responsive" },
            { value: 14, suffix: "d", label: "Turnaround Time" }
          ]}
        />
      </div>

      <div id="demo-contact" className="py-[var(--section-space)]">
        <ContactUnderlineForm
          title="Select the Pro Package."
          fields={[
            { name: "name", label: "Full Name", placeholder: "Zach Casey", required: true },
            { name: "email", label: "Email Address", type: "email", placeholder: "", required: true },
            { name: "message", label: "Project Goals", type: "textarea", placeholder: "Detail your features and branding...", required: true }
          ]}
          servicesLabel="Selected Package"
          services={["Pro Package", "Launch Package", "Max Package"]}
          button={{ text: "Request Pro Build" }}
          successText="Request received! We'll reach out within 24 hours."
          sendingText="Submitting..."
          errorText="Error sending. Please retry."
        />
      </div>
    </div>
  );
}
