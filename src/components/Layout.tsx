import { useState, useEffect } from 'react'
import { Outlet, Link, useLocation } from 'react-router-dom'
import { Phone, Menu, X } from 'lucide-react'

// Page metadata definition helper
const pageMetaMap: Record<string, { title: string; description: string; path: string }> = {
  '/': {
    title: 'Websites, Apps and Video Ads | Casey Consolidated Media',
    description: 'Custom websites, mobile apps and video ads for growing businesses. Launch $1,999, Pro $3,499. See a free mockup of your website before you pay.',
    path: '/',
  },
  '/start': {
    title: 'Get Free Mockup | Casey Consolidated Media',
    description: 'Get a free custom mockup of your website before you pay. Custom websites, mobile apps and video ads for growing businesses.',
    path: '/start',
  },
  '/feedback': {
    title: 'Project Feedback | Casey Consolidated Media',
    description: 'Send your thoughts or revision details directly to Zach.',
    path: '/feedback',
  },
  '/agreement': {
    title: 'Agreement | Casey Consolidated Media',
    description: 'Master Services Agreement for Casey Consolidated Media.',
    path: '/agreement',
  },
  '/privacy': {
    title: 'Privacy Policy | Casey Consolidated Media',
    description: 'Privacy Policy for Casey Consolidated Media.',
    path: '/privacy',
  },
  '/book': {
    title: 'Book 15-Min Call | Casey Consolidated Media',
    description: 'Book a free 15-minute consultation call with Zach Casey.',
    path: '/book',
  },
  '/book30': {
    title: 'Book 30-Min Call | Casey Consolidated Media',
    description: 'Book a 30-minute strategy session with Zach Casey.',
    path: '/book30',
  },
}

function PageHeadManager() {
  const location = useLocation()

  useEffect(() => {
    const meta = pageMetaMap[location.pathname] || {
      title: 'Websites, Apps and Video Ads | Casey Consolidated Media',
      description: 'Custom websites, mobile apps and video ads for growing businesses.',
      path: location.pathname,
    }

    const canonicalUrl = `https://caseyconsolidatedmedia.com${meta.path === '/' ? '' : meta.path}`

    // Update document title
    document.title = meta.title

    // Update meta description
    let descMeta = document.querySelector('meta[name="description"]')
    if (!descMeta) {
      descMeta = document.createElement('meta')
      descMeta.setAttribute('name', 'description')
      document.head.appendChild(descMeta)
    }
    descMeta.setAttribute('content', meta.description)

    // Update canonical link
    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null
    if (!canonicalLink) {
      canonicalLink = document.createElement('link')
      canonicalLink.setAttribute('rel', 'canonical')
      document.head.appendChild(canonicalLink)
    }
    canonicalLink.setAttribute('href', canonicalUrl)

    // Update Open Graph tags
    const updateMetaTag = (property: string, content: string) => {
      let el = document.querySelector(`meta[property="${property}"]`) || document.querySelector(`meta[name="${property}"]`)
      if (!el) {
        el = document.createElement('meta')
        if (property.startsWith('og:')) {
          el.setAttribute('property', property)
        } else {
          el.setAttribute('name', property)
        }
        document.head.appendChild(el)
      }
      el.setAttribute('content', content)
    }

    updateMetaTag('og:title', meta.title)
    updateMetaTag('og:description', meta.description)
    updateMetaTag('og:url', canonicalUrl)
    updateMetaTag('twitter:title', meta.title)
    updateMetaTag('twitter:description', meta.description)

    // Manage ProfessionalService JSON-LD block (on homepage only)
    let jsonLdScript = document.getElementById('professional-service-jsonld') as HTMLScriptElement | null
    if (location.pathname === '/') {
      if (!jsonLdScript) {
        jsonLdScript = document.createElement('script')
        jsonLdScript.id = 'professional-service-jsonld'
        jsonLdScript.type = 'application/ld+json'
        document.head.appendChild(jsonLdScript)
      }
      const schemaData = {
        '@context': 'https://schema.org',
        '@type': 'ProfessionalService',
        'name': 'Casey Consolidated Media',
        'url': 'https://caseyconsolidatedmedia.com',
        'telephone': '+1-720-772-7517',
        'address': {
          '@type': 'PostalAddress',
          'addressLocality': 'Denver',
          'addressRegion': 'CO',
          'addressCountry': 'US',
        },
        'sameAs': [
          'https://www.instagram.com/caseycreationsmedia/',
          'https://www.facebook.com/CaseyConsolidatedMedia',
          'https://www.youtube.com/@caseyconsolidatedmedia',
          'https://www.tiktok.com/@caseyconsolidatedmedia',
          'https://x.com/CCMediaCreation',
          'https://www.google.com/maps?cid=3380308532185065019',
        ],
      }
      jsonLdScript.textContent = JSON.stringify(schemaData)
    } else if (jsonLdScript) {
      jsonLdScript.remove()
    }
  }, [location.pathname])

  return null
}

export default function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()

  const isHome = location.pathname === '/'

  const navLinks = [
    { label: 'Packages', href: isHome ? '#pricing' : '/#pricing' },
    { label: 'What you get', href: isHome ? '#what-you-get' : '/#what-you-get' },
    { label: 'Samples', href: isHome ? '#samples' : '/#samples' },
    { label: 'How it works', href: isHome ? '#how-it-works' : '/#how-it-works' },
    { label: 'About', href: isHome ? '#about' : '/#about' },
    { label: 'FAQ', href: isHome ? '#faq' : '/#faq' },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-[#F5FAFE] text-[#0C2233] relative font-sans">
      <PageHeadManager />

      {/* Floating White Pill Navbar */}
      <header className="fixed top-4 left-0 right-0 z-50 px-4 flex justify-center pointer-events-none">
        <div className="bg-white/95 backdrop-blur-md border border-slate-200/80 shadow-lg shadow-slate-200/40 rounded-full px-4 py-2.5 flex items-center justify-between w-full max-w-5xl pointer-events-auto transition-all">
          {/* Logo & Brand Name */}
          <Link to="/" className="flex items-center gap-2.5 hover:opacity-90 transition-opacity pl-1">
            <img
              src="https://storage.googleapis.com/webild/users/user_3NkGq2Xr63YrKNj3R7eQd9Hbo1E/uploaded-1797885789826-35f7myct.png"
              alt="Casey Consolidated Media logo"
              className="w-7 h-7 object-contain"
            />
            <span className="font-heading font-bold text-base md:text-lg text-[#0C2233] tracking-tight">
              Casey Consolidated Media
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#0C2233]/80">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-[#0B6BCB] transition-colors py-2 min-h-[44px] flex items-center"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden lg:flex items-center pr-1">
            <Link
              to="/book"
              className="bg-[#0B6BCB] text-white font-medium text-sm px-5 py-2 rounded-full hover:bg-[#0957a5] transition-colors shadow-sm min-h-[44px] flex items-center justify-center"
            >
              Book a free call
            </Link>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-full hover:bg-slate-100 text-[#0C2233] transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Dropdown Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white/95 backdrop-blur-xl flex flex-col pt-24 px-6 pb-20 lg:hidden">
          <nav className="flex flex-col gap-5 text-lg font-medium text-[#0C2233]">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 border-b border-slate-100 hover:text-[#0B6BCB] min-h-[44px] flex items-center"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-8 flex flex-col gap-3">
            <Link
              to="/book"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full bg-[#0B6BCB] text-white text-center font-semibold py-3 rounded-full shadow-md text-base min-h-[44px] flex items-center justify-center"
            >
              Book a free call
            </Link>
            <a
              href="tel:720-772-7517"
              className="w-full bg-slate-100 text-[#0C2233] text-center font-medium py-3 rounded-full text-base flex items-center justify-center gap-2 min-h-[44px]"
            >
              <Phone className="w-4 h-4 text-[#0B6BCB]" />
              Call (720) 772-7517
            </a>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 pb-20 lg:pb-0">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200/80 pt-16 pb-12 px-4 md:px-8 mt-auto">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-200/80">
            {/* Col 1: Brand & Bio */}
            <div className="lg:col-span-2 flex flex-col gap-4">
              <Link to="/" className="flex items-center gap-2.5">
                <img
                  src="https://storage.googleapis.com/webild/users/user_3NkGq2Xr63YrKNj3R7eQd9Hbo1E/uploaded-1797885789826-35f7myct.png"
                  alt="Casey Consolidated Media logo"
                  className="w-8 h-8 object-contain"
                />
                <span className="font-heading font-bold text-xl text-[#0C2233]">
                  Casey Consolidated Media
                </span>
              </Link>
              <p className="text-sm text-slate-600 max-w-sm leading-relaxed">
                Websites, mobile apps and video ads for growing businesses.
              </p>
            </div>

            {/* Col 2: Company */}
            <div>
              <h4 className="font-heading font-bold text-sm text-[#0C2233] uppercase tracking-wider mb-4">
                Company
              </h4>
              <ul className="flex flex-col gap-1">
                <li>
                  <a href={isHome ? '#about' : '/#about'} className="inline-flex items-center min-h-[44px] text-sm text-slate-600 hover:text-[#0B6BCB] transition-colors">
                    About Zach
                  </a>
                </li>
                <li>
                  <a href={isHome ? '#pricing' : '/#pricing'} className="inline-flex items-center min-h-[44px] text-sm text-slate-600 hover:text-[#0B6BCB] transition-colors">
                    Packages & Pricing
                  </a>
                </li>
                <li>
                  <a href={isHome ? '#how-it-works' : '/#how-it-works'} className="inline-flex items-center min-h-[44px] text-sm text-slate-600 hover:text-[#0B6BCB] transition-colors">
                    How it works
                  </a>
                </li>
                <li>
                  <a href={isHome ? '#samples' : '/#samples'} className="inline-flex items-center min-h-[44px] text-sm text-slate-600 hover:text-[#0B6BCB] transition-colors">
                    Sample Projects
                  </a>
                </li>
                <li>
                  <a href={isHome ? '#faq' : '/#faq'} className="inline-flex items-center min-h-[44px] text-sm text-slate-600 hover:text-[#0B6BCB] transition-colors">
                    Common Questions
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 3: Services */}
            <div>
              <h4 className="font-heading font-bold text-sm text-[#0C2233] uppercase tracking-wider mb-4">
                Services
              </h4>
              <ul className="flex flex-col gap-1">
                <li>
                  <a href={isHome ? '#what-you-get' : '/#what-you-get'} className="inline-flex items-center min-h-[44px] text-sm text-slate-600 hover:text-[#0B6BCB] transition-colors">
                    Custom Websites
                  </a>
                </li>
                <li>
                  <a href={isHome ? '#what-you-get' : '/#what-you-get'} className="inline-flex items-center min-h-[44px] text-sm text-slate-600 hover:text-[#0B6BCB] transition-colors">
                    Mobile Applications
                  </a>
                </li>
                <li>
                  <a href={isHome ? '#what-you-get' : '/#what-you-get'} className="inline-flex items-center min-h-[44px] text-sm text-slate-600 hover:text-[#0B6BCB] transition-colors">
                    Video Advertisements
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 4: Contact & Legal */}
            <div>
              <h4 className="font-heading font-bold text-sm text-[#0C2233] uppercase tracking-wider mb-4">
                Contact & Legal
              </h4>
              <ul className="flex flex-col gap-1">
                <li>
                  <a href="tel:720-772-7517" className="inline-flex items-center min-h-[44px] text-sm text-slate-600 hover:text-[#0B6BCB] transition-colors">
                    Call (720) 772-7517
                  </a>
                </li>
                <li>
                  <a href="sms:720-503-2408" className="inline-flex items-center min-h-[44px] text-sm text-slate-600 hover:text-[#0B6BCB] transition-colors">
                    Text (720) 503-2408
                  </a>
                </li>
                <li>
                  <a href="mailto:zachcasey@caseyconsolidatedmedia.com" className="inline-flex items-center min-h-[44px] text-sm text-slate-600 hover:text-[#0B6BCB] transition-colors">
                    Email Zach
                  </a>
                </li>
                <li>
                  <Link to="/agreement" className="inline-flex items-center min-h-[44px] text-sm text-slate-600 hover:text-[#0B6BCB] transition-colors font-medium text-[#0B6BCB]">
                    Agreement
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" className="inline-flex items-center min-h-[44px] text-sm text-slate-600 hover:text-[#0B6BCB] transition-colors font-medium text-[#0B6BCB]">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <a
                    href="https://billing.stripe.com/p/login/5kQ00l9aucQ63ua2dB97G00"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center min-h-[44px] text-sm text-slate-600 hover:text-[#0B6BCB] transition-colors font-medium text-[#0B6BCB]"
                  >
                    Manage or cancel a monthly plan
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Footer Bottom Info Line (No copyright line per instructions) */}
          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-600 text-center md:text-left">
            <div>
              Casey Consolidated Media Agency.
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-slate-600 font-medium">
              <a href="https://www.instagram.com/caseycreationsmedia/" target="_blank" rel="noopener noreferrer" className="hover:text-[#0B6BCB] min-h-[44px] inline-flex items-center">Instagram</a>
              <a href="https://www.facebook.com/CaseyConsolidatedMedia" target="_blank" rel="noopener noreferrer" className="hover:text-[#0B6BCB] min-h-[44px] inline-flex items-center">Facebook</a>
              <a href="https://www.youtube.com/@caseyconsolidatedmedia" target="_blank" rel="noopener noreferrer" className="hover:text-[#0B6BCB] min-h-[44px] inline-flex items-center">YouTube</a>
              <a href="https://www.tiktok.com/@caseyconsolidatedmedia" target="_blank" rel="noopener noreferrer" className="hover:text-[#0B6BCB] min-h-[44px] inline-flex items-center">TikTok</a>
              <a href="https://x.com/CCMediaCreation" target="_blank" rel="noopener noreferrer" className="hover:text-[#0B6BCB] min-h-[44px] inline-flex items-center">X</a>
              <a href="https://www.google.com/maps?cid=3380308532185065019" target="_blank" rel="noopener noreferrer" className="hover:text-[#0B6BCB] min-h-[44px] inline-flex items-center">Google Maps</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Fixed Bottom Action Bar */}
      <div className="lg:hidden fixed bottom-3 left-4 right-4 z-40 flex items-center justify-between gap-3 bg-white/95 backdrop-blur-md p-2 rounded-full shadow-xl border border-slate-200">
        <a
          href="tel:720-772-7517"
          className="flex-1 bg-white text-[#0C2233] border border-slate-200 font-semibold text-sm py-2.5 rounded-full flex items-center justify-center gap-2 shadow-sm active:bg-slate-50 min-h-[44px]"
        >
          <Phone className="w-4 h-4 text-[#0B6BCB]" />
          Call
        </a>
        <Link
          to="/book"
          className="flex-1 bg-[#0B6BCB] text-white font-semibold text-sm py-2.5 rounded-full text-center shadow-md active:bg-[#0957a5] min-h-[44px] flex items-center justify-center"
        >
          Book a free call
        </Link>
      </div>
    </div>
  )
}
