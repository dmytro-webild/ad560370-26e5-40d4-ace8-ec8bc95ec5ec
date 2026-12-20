import { Outlet } from "react-router-dom";
import NavbarMenuPill from "@/components/navbars/NavbarMenuPill";
import FooterWordmarkLanding from "@/components/sections/footer/FooterWordmarkLanding";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarMenuPill
          brand="Casey Consolidated Media"
          navItems={[
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "About Founder",
              href: "#about"
            },
            {
              name: "Demo Previews",
              href: "#demo-previews"
            },
            {
              name: "Pricing",
              href: "#pricing"
            },
            {
              name: "Work",
              href: "#gallery"
            },
            {
              name: "Process",
              href: "#metrics"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          contact={{
            text: "zachcasey@caseyconsolidatedmedia.com",
            href: "mailto:zachcasey@caseyconsolidatedmedia.com"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer" className="relative z-[45]">
        <FooterWordmarkLanding
          brand="Casey Consolidated Media"
          links={[
            {
              text: "Services",
              href: "#services"
            },
            {
              text: "About Founder",
              href: "#about"
            },
            {
              text: "Demo Previews",
              href: "#demo-previews"
            },
            {
              text: "Pricing",
              href: "#pricing"
            },
            {
              text: "Work",
              href: "#gallery"
            },
            {
              text: "Contact",
              href: "#contact"
            }
          ]}
          tagline="See your site before you pay. Clean, fast websites, client demos, and video ads for ambitious companies."
          copyright="© 2026 Casey Consolidated Media. All rights reserved."
        />
      </footer>
    </div>
  );
}
