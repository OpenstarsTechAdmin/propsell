import { useEffect } from 'react'
import { Link } from 'react-router-dom'

import PropsellLogo from '../components/PropsellLogo'
import { APP_URL } from '../lib/app'

const CONTACT = 'tech@openstars.in'

export default function Contact() {
  useEffect(() => {
    document.title = 'Contact · PropSell'
  }, [])

  return (
    <div className="min-h-full bg-white text-slate-800 dark:bg-night-950 dark:text-slate-200">
      <header className="border-b border-slate-200/70 bg-white/90 backdrop-blur dark:border-night-800 dark:bg-night-950/90">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-5 py-3.5">
          <Link to="/" aria-label="PropSell home">
            <PropsellLogo />
          </Link>
          <div className="flex items-center gap-4 text-xs font-medium text-slate-600 dark:text-slate-300">
            <Link to="/" className="hover:text-brand-700 dark:hover:text-brand-300">
              Home
            </Link>
            <a href={`${APP_URL}/login`} className="hover:text-brand-700 dark:hover:text-brand-300">
              Sign in
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-10">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Contact us
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
          Questions about PropSell, your account, or a problem connecting WhatsApp?
          Email us and we will reply within one business day.
        </p>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-night-800 dark:bg-night-900">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Email
          </p>
          <a
            href={`mailto:${CONTACT}`}
            className="mt-1 inline-block text-lg font-semibold text-brand-600 hover:underline dark:text-brand-300"
          >
            {CONTACT}
          </a>
          <p className="mt-3 text-xs leading-5 text-slate-500 dark:text-slate-400">
            Include the phone number you use with PropSell and, for technical issues,
            what you were doing when it happened. Never email your password or an
            OTP code.
          </p>
        </div>

        <div className="mt-8">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Already have an account?
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
            Sign in to the PropSell app to see your leads and listings.
          </p>
          <a
            href={`${APP_URL}/login`}
            className="mt-4 inline-flex rounded-xl bg-brand-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-brand-700"
          >
            Open the app
          </a>
        </div>
      </main>

      <footer className="border-t border-slate-200/70 dark:border-night-800">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 px-5 py-5 text-[11px] text-slate-500 dark:text-slate-400">
          <span>© 2026 OpenStars Pvt Ltd.</span>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="hover:text-slate-700 dark:hover:text-slate-200">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-slate-700 dark:hover:text-slate-200">
              Terms of Service
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
