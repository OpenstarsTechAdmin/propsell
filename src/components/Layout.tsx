import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'

import PropsellLogo from './PropsellLogo'
import { APP_URL, CONTACT_EMAIL, INSTAGRAM_URL, LINKEDIN_URL } from '../lib/app'

const LEFT = [
  ['/product', 'Product'],
  ['/learn', 'Learn'],
  ['/platform', 'Platform'],
] as const
const RIGHT = [
  ['/pricing', 'Pricing'],
  ['/support', 'Support'],
  ['/company', 'Company'],
] as const

const navClass = ({ isActive }: { isActive: boolean }) =>
  `border-b-2 py-1 ${isActive ? 'border-brand-600 text-black' : 'border-transparent text-slate-600 hover:text-black'}`

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = (items: typeof LEFT | typeof RIGHT) =>
    items.map(([to, label]) => (
      <NavLink key={to} to={to} className={navClass}>
        {label}
      </NavLink>
    ))

  return (
    <header
      className={`sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur transition-shadow duration-300 ${scrolled ? 'shadow-[0_6px_20px_-12px_rgba(0,0,0,0.25)]' : ''}`}
    >
      <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-6 px-5 py-4">
        <nav className="hidden items-center gap-7 text-sm font-medium md:flex">{links(LEFT)}</nav>
        <Link to="/" aria-label="Propsell home" className="col-start-1 md:col-start-2">
          <PropsellLogo />
        </Link>
        <div className="col-start-3 flex items-center justify-end gap-7 text-sm font-medium">
          <nav className="hidden items-center gap-7 md:flex">{links(RIGHT)}</nav>
          <a
            href={`${APP_URL}/login`}
            className="hidden rounded-md bg-brand-600 px-4 py-2 font-semibold text-white hover:bg-brand-700 md:inline-flex"
          >
            Sign in
          </a>
          <button
            type="button"
            className="rounded-md border border-slate-300 px-3 py-1.5 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}
          >
            Menu
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" className="border-t border-slate-200 px-5 py-3 md:hidden">
          <div className="flex flex-col gap-1 text-base font-medium">
            {[...LEFT, ...RIGHT].map(([to, label]) => (
              <NavLink key={to} to={to} className="py-2">
                {label}
              </NavLink>
            ))}
            <a href={`${APP_URL}/login`} className="py-2 text-brand-600">
              Sign in
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}

function Footer() {
  const deletion = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Data deletion request')}`
  return (
    <footer className="bg-black text-slate-300">
      <div className="mx-auto max-w-6xl px-5 py-14 text-sm leading-7">
        <img src="/logo-full-white.png" alt="Propsell" className="h-8 w-auto" />
        <p className="mt-6 max-w-3xl">
          Openstars Private Limited is committed to making Propsell accessible to everyone,
          including people with disabilities. We keep improving, and we welcome your feedback and
          requests. Please{' '}
          <Link to="/support" className="text-white underline underline-offset-2">
            let us know
          </Link>
          .
        </p>
        <p className="mt-5 max-w-3xl">
          <span className="font-semibold text-white">Disclaimer.</span> Propsell is software.
          Propsell is not a real estate broker or agent. Brokers using Propsell are responsible
          for their own RERA registration and legal compliance.
        </p>
        <p className="mt-5">Your data is handled as per our Privacy Policy.</p>
        <nav className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-white">
          <Link to="/terms" className="hover:underline">Terms of Service</Link>
          <Link to="/privacy" className="hover:underline">Privacy Policy</Link>
          <a href={deletion} className="hover:underline">Data Deletion Request</a>
          <Link to="/support" className="hover:underline">Contact Support</Link>
        </nav>
        {/* shortcut: store badges are left out until the apps are published. */}
        <p className="mt-5">
          Follow us on{' '}
          <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="text-white underline underline-offset-2">
            LinkedIn
          </a>
          {' · '}
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="text-white underline underline-offset-2">
            Instagram
          </a>
        </p>
        <p className="mt-8 border-t border-white/15 pt-6">
          Propsell is a product of Openstars Private Limited, Office No. 101, First Floor,
          Innov8, Suman Business Park, Kalyani Nagar, Pune, Maharashtra 411014, India.
        </p>
        <p>© 2026 Openstars Private Limited</p>
      </div>
    </footer>
  )
}

export default function Layout() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0)
  }, [pathname, hash])

  // Reveal each [data-reveal] block as it scrolls into view (CSS in index.css).
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }),
      { rootMargin: '0px 0px -60px 0px' },
    )
    document.querySelectorAll('[data-reveal]:not(.in)').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [pathname])

  return (
    <div className="flex min-h-full flex-col bg-white text-black">
      <Header />
      <main key={pathname} className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
