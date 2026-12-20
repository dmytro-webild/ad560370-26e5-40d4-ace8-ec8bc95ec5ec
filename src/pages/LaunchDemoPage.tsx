import HeroShapeSplit from "@/components/sections/hero/HeroShapeSplit";
import ServicesGhostList from "@/components/sections/features/ServicesGhostList";
import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";

export default function LaunchDemoPage() {
  return (
    <div className="relative min-h-screen pt-20">
      {/* Demo Top Banner */}
      <div className="bg-accent/10 border-b border-accent/20 py-3 px-4 text-center">
        <p className="font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-wider text-accent">
          ⚡ Interactive Demo Site — Launch Package ($1,999)
        </p>
      </div>

      <div id="demo-hero" data-section="hero">
        <HeroShapeSplit
          tag="Launch Level / Demo Site"
          title="Fast, Clean Web Presence for Modern Business"
          description="Built with Webild's high-speed rendering engine. 100% human-reviewed, mobile-optimized, and ready to launch in 7 days."
          primaryButton={{
            text: "Choose Launch Plan",
            href: "/#contact"
          }}
          secondaryButton={{
            text: "Explore Features",
            href: "#features"
          }}
          scrollLabel="Scroll to view demo"
          introDelay={0.2}
        />
      </div>

      <div id="features" className="py-[var(--section-space)]">
        <div className="w-[var(--container)] mx-auto">
          <div className="kit-glass p-8 lg:p-12 mb-12">
            <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] mb-4">
              Included in the Launch Package
            </h2>
            <p className="text-[length:var(--text-body)] text-muted-foreground max-w-2xl">
              Everything required to establish an immediate high-converting web presence for your business.
            </p>
          </div>
        </div>

        <ServicesGhostList
          tag="01 / Scope & Specs"
          items={[
            {
              title: "3 Core Pages",
              description: "Custom designed Home, Services, and Contact pages tailored to your brand identity."
            },
            {
              title: "7-Day Delivery",
              description: "Rapid turn-around from initial brief to live production site."
            },
            {
              title: "Mobile Responsive",
              description: "Fluid design across mobile screens, tablets, and desktop displays."
            },
            {
              title: "Human Quality Gate",
              description: "Every line of code and visual asset is thoroughly tested and verified by an engineer.",
              button: {
                text: "Select Launch Package",
                href: "/#pricing"
              }
            }
          ]}
          description="A sharp first impression built with Webild palettes and precision typography."
        />
      </div>

      {/* Demo Contact Form */}
      <div id="demo-contact" className="py-[var(--section-space)]">
        <ContactUnderlineForm
          title="Get your site started today."
          fields={[
            { name: "name", label: "Full Name", placeholder: "Jane Doe", required: true },
            { name: "email", label: "Email Address", type: "email", placeholder: "", required: true },
            { name: "message", label: "Business Details", type: "textarea", placeholder: "Tell us about your project...", required: true }
          ]}
          servicesLabel="Selected Package"
          services={["Launch Package", "Pro Package", "Max Package"]}
          button={{ text: "Submit Inquiry" }}
          successText="Thank you! We will reach out shortly."
          sendingText="Sending inquiry..."
          errorText="Unable to send. Please try again."
        />
      </div>
    </div>
  );
}
