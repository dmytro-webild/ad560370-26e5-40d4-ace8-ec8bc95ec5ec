import HeroShapeSplit from "@/components/sections/hero/HeroShapeSplit";
import ServicesGhostList from "@/components/sections/features/ServicesGhostList";
import PricingScopeColumns from "@/components/sections/pricing/PricingScopeColumns";
import GalleryWordPanels from "@/components/sections/gallery/GalleryWordPanels";
import MetricsPhotoGrow from "@/components/sections/metrics/MetricsPhotoGrow";
import FaqHairlineIndex from "@/components/sections/faq/FaqHairlineIndex";
import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";
import ModelStage from "@/components/kit/ModelStage";
import LoaderWordmarkHandoff from "@/components/loaders/LoaderWordmarkHandoff";
import LaptopScroll from "@/components/showcase/LaptopScroll";
import LiquidGlassCarousel from "@/components/showcase/LiquidGlassCarousel";
import CLogoModel from "@/components/models/CLogoModel";

export default function HomePage() {
  return (
    <>
      <ModelStage
        model={<CLogoModel />}
        fixed={{
          sm: {
            y: 0.8,
            scale: 0.7
          },
          scroll: {
            rotate: 540,
            tilt: 14,
            scale: 0.08,
            x: 0.05
          }
        }}
        dpr={{
          lg: 1.5,
          sm: 1.25
        }}
      />

      <LoaderWordmarkHandoff
        brand="Casey Consolidated Media"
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

      {/* Component 1: Laptop Scroll */}
      <div id="laptop" data-webild-section="LaptopScroll" data-webild-section-id="LaptopScroll-1" data-section="laptop" className="relative z-[45]">
        <LaptopScroll
          tag="01 / Interactive 3D Showcase"
          title="See your website on screen before launch."
          imageSrc="https://storage.googleapis.com/webild/users/user_3NkGq2Xr63YrKNj3R7eQd9Hbo1E/site/791a8898-d906-4808-8a0f-f34a3d86b112.webp?_wi=1"
          imageAlt="Casey Consolidated Media website running on a laptop"
        />
      </div>

      <div id="pricing" data-webild-section="PricingScopeColumns" data-webild-section-id="PricingScopeColumns-1" data-section="pricing" className="relative z-[45]">
        <PricingScopeColumns
          tag="Packages"
          title="Three Website Packages"
          description="Select the level that fits your business needs. Preview live interactive demo sites for each package below."
          items={[
            {
              title: "Launch",
              description: "Launch Website Package — Live Interactive Template Demo",
              specs: [
                {
                  label: "Design",
                  value: "Modern design"
                },
                {
                  label: "Performance",
                  value: "Fast performance"
                },
                {
                  label: "Optimization",
                  value: "Mobile optimized"
                },
                {
                  label: "Review",
                  value: "100% human reviewed"
                }
              ],
              demoHref: "/demo/launch",
              button: {
                text: "Select Launch",
                href: "#contact"
              }
            },
            {
              title: "Pro",
              description: "Pro Website Package — Live Interactive Template Demo",
              specs: [
                {
                  label: "Design",
                  value: "Custom UI elements"
                },
                {
                  label: "Performance",
                  value: "SEO focused"
                },
                {
                  label: "Optimization",
                  value: "Priority testing"
                },
                {
                  label: "Review",
                  value: "Advanced features"
                }
              ],
              demoHref: "/demo/pro",
              button: {
                text: "Select Pro",
                href: "#contact"
              }
            },
            {
              title: "Max",
              description: "Max Website Package — Live Interactive Template Demo",
              specs: [
                {
                  label: "Design",
                  value: "Full scale build"
                },
                {
                  label: "Performance",
                  value: "Advanced integrations"
                },
                {
                  label: "Optimization",
                  value: "Owner dashboard"
                },
                {
                  label: "Review",
                  value: "Extended support"
                }
              ],
              demoHref: "/demo/max",
              button: {
                text: "Select Max",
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
          tag="05 / METRICS"
          title="From Call to Launch in 7 Days"
          imageSrc="https://storage.googleapis.com/webild/users/user_3NkGq2Xr63YrKNj3R7eQd9Hbo1E/site/b6fb85b4-f352-4207-b3bd-c1b61fba24a1.webp?_wi=1"
          imageAlt="The Launch demo website on a laptop in a modern coffee shop"
          items={[
            {
              value: 7,
              suffix: "d",
              label: "Days to launch"
            },
            {
              value: 24,
              suffix: "mo",
              label: "Payment plan terms"
            },
            {
              value: 100,
              suffix: "%",
              label: "Human reviewed code"
            },
            {
              value: 50,
              suffix: "%",
              label: "Money back guarantee"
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
