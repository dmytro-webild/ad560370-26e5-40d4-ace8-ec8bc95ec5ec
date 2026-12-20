import HeroShapeSplit from "@/components/sections/hero/HeroShapeSplit";
import ServicesGhostList from "@/components/sections/features/ServicesGhostList";
import AboutFounderSection from "@/components/sections/about/AboutFounderSection";
import PricingScopeColumns from "@/components/sections/pricing/PricingScopeColumns";
import DemoPreviewSection from "@/components/sections/demo/DemoPreviewSection";
import GalleryWordPanels from "@/components/sections/gallery/GalleryWordPanels";
import MetricsPhotoGrow from "@/components/sections/metrics/MetricsPhotoGrow";
import FaqHairlineIndex from "@/components/sections/faq/FaqHairlineIndex";
import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";
import NameWipeLoader from "@/components/showcase/NameWipeLoader";
import LaptopScroll from "@/components/showcase/LaptopScroll";
import LiquidGlassCarousel from "@/components/showcase/LiquidGlassCarousel";

export default function HomePage() {
  return (
    <>
      <NameWipeLoader
        name="Casey Consolidated Media"
      />

      <div id="hero" data-webild-section="HeroShapeSplit" data-webild-section-id="HeroShapeSplit-1" data-section="hero" className="relative z-[45]">
        <HeroShapeSplit
          tag="00 / Media & Web"
          title="Casey Consolidated Media"
          description="See your site before you pay. We build clean, fast websites, mobile apps, and video ads for ambitious businesses."
          primaryButton={{
            text: "See Free Mockup",
            href: "#pricing"
          }}
          secondaryButton={{
            text: "Our Services",
            href: "#services"
          }}
          scrollLabel="Scroll to discover"
          introDelay={1.7}
        />
      </div>

      <div id="services" data-webild-section="ServicesGhostList" data-webild-section-id="ServicesGhostList-1" data-section="services" className="relative z-[45]">
        <ServicesGhostList
          tag="02 / Services"
          items={[
            {
              title: "Websites",
              description: "Clean, fast websites planned, reviewed, tested, and approved by a person."
            },
            {
              title: "Mobile Apps",
              description: "Apps for iPhone and Android for modern growing businesses."
            },
            {
              title: "Video Ads",
              description: "New video ads made with AI tools plus human editing every month."
            },
            {
              title: "Human Review",
              description: "Every deliverable is 100% human-reviewed and tested before launch.",
              button: {
                text: "View pricing",
                href: "#pricing"
              }
            }
          ]}
          description="Clean, fast websites, apps, and video ads for growing businesses."
        />
      </div>

      {/* Section: Everything About Zach Casey & Founder Profile */}
      <div id="about" data-webild-section="AboutFounderSection" data-webild-section-id="AboutFounderSection-1" data-section="about" className="relative z-[45]">
        <AboutFounderSection />
      </div>

      {/* Component 1: Laptop Scroll */}
      <div id="laptop" data-webild-section="LaptopScroll" data-webild-section-id="LaptopScroll-1" data-section="laptop" className="relative z-[45]">
        <LaptopScroll
          tag="01 / Interactive 3D Showcase"
          title="See your website on screen before launch."
          imageSrc="https://storage.googleapis.com/webild/users/user_3NkGq2Xr63YrKNj3R7eQd9Hbo1E/site/791a8898-d906-4808-8a0f-f34a3d86b112.webp?_wi=1"
          imageAlt="Casey Consolidated Media website running on a laptop"
        />
      </div>

      {/* Component: Client Demo Previews & Feature Integration */}
      <div id="demo-previews" data-webild-section="DemoPreviewSection" data-webild-section-id="DemoPreviewSection-1" data-section="demo" className="relative z-[45]">
        <DemoPreviewSection />
      </div>

      <div id="pricing" data-webild-section="PricingScopeColumns" data-webild-section-id="PricingScopeColumns-1" data-section="pricing" className="relative z-[45]">
        <PricingScopeColumns
          tag="Packages"
          title="Website Packages"
          description="Select the level that fits your business needs. Preview live interactive demo sites for each package below."
          items={[
            {
              title: "Launch",
              description: "Launch Package — Clean fast website, mobile app platform, and video ad setup delivered in 7 days.",
              price: "$1,999",
              period: "1-Time Payment or $199/mo (12-Month Flex)",
              specs: [
                { label: "Web Platform", value: "Custom Fast Website" },
                { label: "Mobile Apps", value: "Responsive Web & Mobile" },
                { label: "Video Ads", value: "Promotional Ad Included" },
                { label: "1-Time Option", value: "$1,999 Pay Once" },
                { label: "12-Mo Flex Option", value: "$199/mo (12-Month Flex)" },
                { label: "Turnaround", value: "7 Days Guaranteed" },
                { label: "Guarantee", value: "100% Money Back If Late" },
                { label: "Code Review", value: "100% Human Reviewed" },
                { label: "Consultation", value: "Call with Zach Included" }
              ],
              demoHref: "/demo/launch",
              button: {
                text: "Book Launch Consultation",
                href: "#contact"
              }
            },
            {
              title: "Pro",
              description: "Pro Package — Custom UI/3D elements, native iOS & Android apps, and monthly video ad campaigns.",
              price: "$3,499",
              period: "1-Time Payment or $349/mo (12-Month Flex)",
              specs: [
                { label: "Web Platform", value: "Custom 3D & Motion Site" },
                { label: "Mobile Apps", value: "Native iOS & Android Apps" },
                { label: "Video Ads", value: "Monthly Video Ad Suite" },
                { label: "1-Time Option", value: "$3,499 Pay Once" },
                { label: "12-Mo Flex Option", value: "$349/mo (12-Month Flex)" },
                { label: "Turnaround", value: "7 Days Guaranteed" },
                { label: "Guarantee", value: "100% Money Back If Late" },
                { label: "Code Review", value: "100% Human Reviewed" },
                { label: "Consultation", value: "Strategy Session Included" }
              ],
              demoHref: "/demo/pro",
              button: {
                text: "Book Pro Consultation",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryWordPanels" data-webild-section-id="GalleryWordPanels-1" data-section="gallery" className="relative z-[45]" data-scene>
        <GalleryWordPanels
          label="Selected Work"
          title="Everything you see is ours."
          items={[
            {
              title: "Dashboard",
              category: "Web Application",
              description: "Custom owner dashboard view built for real-time operation tracking and business management.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NkGq2Xr63YrKNj3R7eQd9Hbo1E/site/791a8898-d906-4808-8a0f-f34a3d86b112.webp?_wi=2",
              imageAlt: "The Casey Consolidated Media website on a laptop in a meeting room"
            },
            {
              title: "Mobile",
              category: "iOS & Android",
              description: "High-speed mobile app interface designed for seamless client engagement and quick navigation.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NkGq2Xr63YrKNj3R7eQd9Hbo1E/site/88149443-0bfc-4e33-b4be-806ee87301a0.webp?_wi=1",
              imageAlt: "Smartphone displaying a mobile app interface."
            },
            {
              title: "Codebase",
              category: "AI Development",
              description: "AI-assisted backend architecture optimized for rapid loading and scalable small business web solutions.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NkGq2Xr63YrKNj3R7eQd9Hbo1E/site/4458b096-7c9c-4f73-a518-7340fb2fff39.webp?_wi=3",
              imageAlt: "A main street of brick shops at golden hour"
            },
            {
              title: "Video",
              category: "Commercial Ads",
              description: "Cinematic promotional video assets crafted for high-converting social media and digital ad campaigns.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NkGq2Xr63YrKNj3R7eQd9Hbo1E/site/d51014d7-19f6-4ed3-9d08-557fd95459c0.webp?_wi=1",
              imageAlt: "The Pro demo website on a laptop in an office at dusk"
            }
          ]}
        />
      </div>

      {/* Component 2: Liquid Glass Carousel */}
      <div id="glass-lens" data-webild-section="LiquidGlassCarousel" data-webild-section-id="LiquidGlassCarousel-1" data-section="carousel" className="relative z-[45]">
        <LiquidGlassCarousel
          tag="04 / Refraction Showcase"
          heading="Visual Glass Lens Media"
        />
      </div>

      <div id="metrics" data-webild-section="MetricsPhotoGrow" data-webild-section-id="MetricsPhotoGrow-1" data-section="metrics" className="relative z-[45]">
        <MetricsPhotoGrow
          tag="05 / METRICS & GUARANTEE"
          title="From Consultation Call to Launch in 7 Days"
          imageSrc="photo://custom responsive client web platform running on desktop laptop"
          imageAlt="Casey Consolidated Media custom responsive web platform build"
          items={[
            {
              value: 7,
              suffix: "d",
              label: "Days to launch guarantee"
            },
            {
              value: 1999,
              prefix: "$",
              label: "1-time payment option ($1,999 / $3,499)"
            },
            {
              value: 24,
              suffix: "mo",
              label: "Flex payment plan terms"
            },
            {
              value: 100,
              suffix: "%",
              label: "Money back if not on time"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqHairlineIndex" data-webild-section-id="FaqHairlineIndex-1" data-section="faq" className="relative z-[45]">
        <FaqHairlineIndex
          tag="06 / FAQ"
          title="Casey Consolidated Media"
          items={[
            {
              title: "What is the process?",
              description: "Every page is planned, reviewed, tested and approved by a person before it goes live."
            },
            {
              title: "Do you offer video ads?",
              description: "Yes, we provide monthly video ads made with AI tools plus human editing."
            },
            {
              title: "Is design fast?",
              description: "We use AI-assisted design and development tools, which lets us deliver in days instead of months."
            },
            {
              title: "Can I see it before paying?",
              description: "Yes, see a free mockup before you pay."
            },
            {
              title: "Who operates Casey Consolidated Media?",
              description: "Casey Consolidated Media is a trade name of CaseyConsolidated LLC, run by founder and CEO Zach Casey. Plenty of good local businesses are held back by their websites."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactUnderlineForm" data-webild-section-id="ContactUnderlineForm-1" data-section="contact" className="relative z-[45]">
        <ContactUnderlineForm
          title="See your site before you pay."
          fields={[
            {
              name: "name",
              label: "Your Name",
              placeholder: "Zach Casey",
              required: true
            },
            {
              name: "email",
              label: "Your Email",
              type: "email",
              placeholder: "zachcasey@caseyconsolidatedmedia.com",
              required: true
            },
            {
              name: "phone",
              label: "Phone Number",
              type: "tel",
              placeholder: "+17207727517"
            },
            {
              name: "message",
              label: "Project Details",
              type: "textarea",
              placeholder: "Tell us about your business goals.",
              required: true
            }
          ]}
          servicesLabel="Select Service"
          services={[
            "Custom Website",
            "Mobile App",
            "Video Ads",
            "Full Package"
          ]}
          button={{
            text: "Contact Zach"
          }}
          successText="Sent, thank you"
          sendingText="Sending..."
          errorText="Not sent, please try again"
        />
      </div>
    </>
  );
}
