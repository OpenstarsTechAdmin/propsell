import { useEffect, useLayoutEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { CONTACT_EMAIL, INSTAGRAM_URL, LINKEDIN_URL } from '../lib/app'
import PropsellLogo from './PropsellLogo'

const DELETION_MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Data Deletion Request')}`

function Nav({ to, children }: { to: string; children: string }) {
  return (
    <NavLink to={to} data-p className={({ isActive }) => (isActive ? 'on' : undefined)}>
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
            <Link className="btn s" to="/signin">
              Sign in
            </Link>
          </div>
        </nav>
      </header>

      <main key={pathname}>
        <Outlet />
      </main>

      {page !== 'home' && page !== 'signin' && (
        <Link className="btn start-free" to="/signin">
          Start free →
        </Link>
      )}

      <footer className="site-footer">
        <div className="w">
          <Link className="logo" to="/" aria-label="Propsell home">
            <PropsellLogo />
          </Link>
          <p>
            Openstars Private Limited is committed to making Propsell accessible to everyone.
            We keep improving, and we welcome your feedback and requests.{' '}
            <Link to="/support" style={{ margin: 0 }}>
              Please let us know.
            </Link>
          </p>
          <p>
            <b>Disclaimer</b>
            <br />
            Propsell is software. Propsell is not a real estate broker or agent. Brokers using Propsell are responsible
            for their own RERA registration and legal compliance.
          </p>
          <p>
            Your data is handled as per our{' '}
            <Link to="/privacy" style={{ margin: 0 }}>
              policy
            </Link>
          </p>
          <p>
            <Link to="/terms">Terms of Service</Link>· <Link to="/privacy">Privacy Policy</Link>·{' '}
            <a href={DELETION_MAILTO}>Data Deletion Request</a>· <Link to="/support">Contact Support</Link>
          </p>
          <p>
            Propsell is a product of Openstars Private Limited, Office No. 101, First Floor, Innov8, Suman Business Park,
            Kalyani Nagar, Pune, Maharashtra 411014, India.
          </p>
          <div className="stores">
            <Link className="btn o s" to="/signin">
              Download on the App Store
            </Link>
            <Link className="btn o s" to="/signin">
              Get it on Google Play
            </Link>
          </div>
          <p>
            Follow us on:{' '}
            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" style={{ margin: 0 }}>
              LinkedIn
            </a>
            ,{' '}
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" style={{ margin: 0 }}>
              Instagram
            </a>
          </p>
          <p>© 2026 Openstars Private Limited</p>
        </div>
      </footer>
    </div>
  )
}
