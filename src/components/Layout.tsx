import { useEffect, useLayoutEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { CONTACT_EMAIL, INSTAGRAM_URL, LINKEDIN_URL, LOGIN_URL } from '../lib/app'
import Icon from './Icon'
import PropsellLogo from './PropsellLogo'

const DELETION_MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Data Deletion Request')}`

function Nav({ to, children }: { to: string; children: string }) {
  return (
    <NavLink to={to} end data-p className={({ isActive }) => (isActive ? 'on' : undefined)}>
      {children}
    </NavLink>
  )
}

function countUp(el: HTMLElement) {
  const n = Number(el.dataset.n)
  const p = el.dataset.p ?? ''
  const s = el.dataset.s ?? ''
  let t0: number | null = null
  const step = (t: number) => {
    t0 ??= t
    const k = Math.min((t - t0) / 1500, 1)
    el.textContent = p + Math.round(n * k).toLocaleString('en-IN') + s
    if (k < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

export default function Layout() {
  const { pathname } = useLocation()
  const page = pathname.replace(/^\//, '') || 'home'
  const [menu, setMenu] = useState(false)

  // The phone menu closes on navigation and on Escape, and stops the page scrolling behind it.
  useEffect(() => setMenu(false), [pathname])
  useEffect(() => {
    if (!menu) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [menu])

  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  // Reveal .rv blocks on scroll and run the .cu counters inside them.
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          e.target.classList.add('in')
          e.target.querySelectorAll<HTMLElement>('.cu').forEach((c) => {
            if (reduce) {
              c.textContent = (c.dataset.p ?? '') + Number(c.dataset.n).toLocaleString('en-IN') + (c.dataset.s ?? '')
            } else countUp(c)
          })
          io.unobserve(e.target)
        }
      },
      { threshold: 0.15 },
    )
    document.querySelectorAll('.rv').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [pathname])

  return (
    <div className="site">
      <header className="site-header">
        <nav className="nav">
          <div>
            <Nav to="/product">Product</Nav>
            <Nav to="/learn">Learn</Nav>
            <Nav to="/platform">Platform</Nav>
          </div>
          <Link className="logo" to="/" aria-label="Propsell home">
            <PropsellLogo />
          </Link>
          <div>
            <Nav to="/pricing">Pricing</Nav>
            <Nav to="/support">Support</Nav>
            <Nav to="/company">Company</Nav>
            <a className="btn o s" href={LOGIN_URL}>
              Sign in
            </a>
          </div>
        </nav>
        <div className="mnav">
          <button
            type="button"
            className="menu-btn"
            aria-label="Open menu"
            aria-expanded={menu}
            aria-controls="site-menu"
            onClick={() => setMenu(true)}
          >
            <Icon name="menu" size={22} />
          </button>
          <Link className="logo" to="/" aria-label="Propsell home">
            <PropsellLogo />
          </Link>
          <a className="btn o s" href={LOGIN_URL}>
            Sign in
          </a>
        </div>
      </header>

      {menu && (
        <>
          <div className="drawer-bg" onClick={() => setMenu(false)} aria-hidden="true" />
          <nav id="site-menu" className="drawer" aria-label="Menu">
            <div className="drawer-head">
              <PropsellLogo />
              <button type="button" className="menu-btn" aria-label="Close menu" onClick={() => setMenu(false)}>
                <Icon name="close" size={22} />
              </button>
            </div>
            <Nav to="/">Home</Nav>
            <Nav to="/product">Product</Nav>
            <Nav to="/learn">Learn</Nav>
            <Nav to="/platform">Platform</Nav>
            <Nav to="/pricing">Pricing</Nav>
            <Nav to="/support">Support</Nav>
            <Nav to="/company">Company</Nav>
            <a className="btn" href={LOGIN_URL}>
              Start free →
            </a>
          </nav>
        </>
      )}

      <main key={pathname}>
        <Outlet />
      </main>

      {page !== 'home' && (
        <a className="btn start-free" href={LOGIN_URL}>
          Start free →
        </a>
      )}

      <footer className="site-footer">
        <div className="w">
          <nav className="links" aria-label="Footer">
            <Link to="/terms">Terms of Service</Link>
            <Link to="/privacy">Privacy Policy</Link>
            <a href={DELETION_MAILTO}>Data Deletion Request</a>
            <Link to="/support">Contact Support</Link>
          </nav>
          <div className="legal">
            <p>
              Openstars Private Limited is committed to making Propsell accessible to everyone. We keep improving, and we
              welcome your feedback and requests. <Link to="/support">Please let us know.</Link>
            </p>
            <p>
              <b>Disclaimer</b>
              <br />
              Propsell is software. Propsell is not a real estate broker or agent. Brokers using Propsell are responsible
              for their own RERA registration and legal compliance.
            </p>
            <p>
              Your data is handled as per our <Link to="/privacy">policy</Link>
            </p>
            <p>
              Propsell is a product of Openstars Private Limited, Office No. 101, First Floor, Innov8, Suman Business
              Park, Kalyani Nagar, Pune, Maharashtra 411014, India.
            </p>
          </div>
          <div className="stores">
            <a className="btn o" href="#">
              <Icon name="apple" size={16} />
              Download on the App Store
            </a>
            <a className="btn o" href="#">
              <Icon name="googleplay" size={15} />
              Get it on Google Play
            </a>
          </div>
          <div className="follow">
            <span>Follow us on:</span>
            <a className="social" href={LINKEDIN_URL} target="_blank" rel="noreferrer">
              <Icon name="linkedin" size={15} />
              LinkedIn
            </a>
            <a className="social" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
              <Icon name="instagram" size={16} />
              Instagram
            </a>
          </div>
          <div className="bottom">
            <Link className="logo" to="/" aria-label="Propsell home">
              <PropsellLogo />
            </Link>
            <p>© 2026 Openstars Private Limited</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
