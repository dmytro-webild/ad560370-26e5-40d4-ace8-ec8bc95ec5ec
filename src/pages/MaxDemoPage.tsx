import HeroShapeSplit from "@/components/sections/hero/HeroShapeSplit";
import ServicesGhostList from "@/components/sections/features/ServicesGhostList";
import GalleryWordPanels from "@/components/sections/gallery/GalleryWordPanels";
import MetricsPhotoGrow from "@/components/sections/metrics/MetricsPhotoGrow";
import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";

export default function MaxDemoPage() {
  return (
    <div className="relative min-h-screen pt-20">
      {/* Demo Top Banner */}
      <div className="bg-accent/10 border-b border-accent/20 py-3 px-4 text-center">
        <p className="font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-wider text-accent">
          ⚡ Interactive Demo Site — Max Package
        </p>
      </div>

      <div id="demo-hero" data-section="hero">
        <HeroShapeSplit
          tag="Max Level / Enterprise Demo Site"
          title="Full Scale Custom Build & Business Suite"
          description="The complete digital flagship package for market leaders. Includes custom owner dashboard, monthly AI video ads, mobile app suites, and ongoing support."
          primaryButton={{
            text: "Choose Max Plan",
            href: "/#contact"
          }}
          secondaryButton={{
            text: "Explore Full Suite",
            href: "#suite"
          }}
          scrollLabel="Scroll to view Max demo"
          introDelay={0.2}
        />
      </div>

      <div id="suite" className="py-[var(--section-space)]">
        <ServicesGhostList
          tag="01 / Enterprise Suite"
          items={[
            {
              title: "Owner Dashboard",
              description: "Custom admin platform view built for real-time analytics, client management, and order tracking."
            },
            {
              title: "Native Mobile Apps",
              description: "Dedicated iOS and Android application builds published to App Store & Google Play."
            },
            {
              title: "Monthly Video Ad Production",
              description: "Continuous stream of monthly commercial clips created with AI generation tools and human video editing."
            },
            {
              title: "Extended 24/7 Priority Support",
              description: "Direct line access to Zach Casey and senior engineering for instant site modifications and maintenance.",
              button: {
                text: "Select Max Package",
                href: "/#pricing"
              }
            }
          ]}
          description="Everything in Launch & Pro, plus enterprise scale integrations and custom software."
        />
      </div>

      <div id="showcase" className="py-[var(--section-space)]">
        <GalleryWordPanels
          label="Max Flagship Features"
          title="Custom built dashboards, apps, and video media."
          items={[
            {
              title: "Custom Portal",
              category: "Web Application",
              description: "Real-time owner controls and client management modules.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NkGq2Xr63YrKNj3R7eQd9Hbo1E/site/791a8898-d906-4808-8a0f-f34a3d86b112.webp?_wi=1",
              imageAlt: "Custom portal dashboard"
            },
            {
              title: "App Store Publishing",
              category: "iOS & Android",
              description: "Native swift & kotlin mobile apps fully configured and published.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NkGq2Xr63YrKNj3R7eQd9Hbo1E/site/88149443-0bfc-4e33-b4be-806ee87301a0.webp?_wi=2",
              imageAlt: "Mobile application preview"
            },
            {
              title: "AI & Human Video Ads",
              category: "Content Pipeline",
              description: "Fresh cinematic video creatives produced monthly to drive ad leads.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NkGq2Xr63YrKNj3R7eQd9Hbo1E/site/d51014d7-19f6-4ed3-9d08-557fd95459c0.webp?_wi=2",
              imageAlt: "Video media production"
            }
          ]}
        />
      </div>

      <div id="metrics" className="py-[var(--section-space)]">
        <MetricsPhotoGrow
          tag="Enterprise Impact Metrics"
          title="Built for Scaling Enterprises"
          imageSrc="https://storage.googleapis.com/webild/users/user_3NkGq2Xr63YrKNj3R7eQd9Hbo1E/site/b6fb85b4-f352-4207-b3bd-c1b61fba24a1.webp?_wi=2"
          imageAlt="Max package metrics dashboard"
          items={[
            { value: 100, suffix: "%", label: "Custom Solution" },
            { value: 24, suffix: "/7", label: "Priority Support" },
            { value: 12, suffix: "mo", label: "Video Production" },
            { value: 100, suffix: "%", label: "Money-Back Guarantee If Not On Time" }
          ]}
        />
      </div>

      <div id="demo-contact" className="py-[var(--section-space)]">
        <ContactUnderlineForm
          title="Get Started with Max."
          fields={[
            { name: "name", label: "Full Name", placeholder: "Zach Casey", required: true },
            { name: "email", label: "Email Address", type: "email", placeholder: "", required: true },
            { name: "phone", label: "Direct Phone", type: "tel", placeholder: "+1 (720) 772-7517" },
            { name: "message", label: "Enterprise Requirements", type: "textarea", placeholder: "Tell us about your organization...", required: true }
          ]}
          servicesLabel="Selected Package"
          services={["Max Package", "Pro Package", "Launch Package"]}
          button={{ text: "Request Max Consultation" }}
          successText="Consultation requested! We will call you directly."
          sendingText="Submitting..."
          errorText="Error sending. Please try again."
        />
      </div>
    </div>
  );
}
