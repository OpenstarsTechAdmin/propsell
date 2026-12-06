import { useEffect } from 'react'
import { Link } from 'react-router-dom'

import PropsellLogo, { PropsellMark } from '../components/PropsellLogo'
import { BuildingIcon } from '../components/icons'
import { APP_URL } from '../lib/app'

const FEATURES = [
  {
    title: 'Capture from WhatsApp',
    body: 'Connect the account you already use, then pick the property groups. PropSell reads those conversations and never sends on your behalf.',
  },
  {
    title: 'Extract with Rahaa AI',
    body: 'Group messages become structured leads and listings, with requirement, budget, locality, configuration and price. The original message stays beside every record.',
  },
  {
    title: 'Match and share',
    body: 'See every lead ranked against your listings, with the reason for each score. Add a broker note, then send a prepared message.',
  },
]

const STEPS = [
  {
    title: 'Connect WhatsApp',
    body: 'Scan a QR code from Settings to link your WhatsApp account. The connection is read-only.',
  },
  {
    title: 'Choose your groups',
    body: 'Select the property groups you are already part of. New messages are captured and extracted automatically.',
  },
  {
    title: 'Match, note, share',
    body: 'Review leads and listings, keep private broker notes, and send the properties that fit.',
  },
]

export default function Landing() {
  useEffect(() => {
    document.title = 'PropSell for real-estate brokers'
  }, [])

  return (
    <div className="min-h-full bg-white text-slate-900 dark:bg-night-950 dark:text-slate-100">
      <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/90 backdrop-blur dark:border-night-800 dark:bg-night-950/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5">
          <Link to="/" aria-label="PropSell home">
            <PropsellLogo />
          </Link>
          <nav className="hidden items-center gap-7 text-xs font-medium text-slate-600 md:flex dark:text-slate-300">
            <a href="#product" className="hover:text-brand-700 dark:hover:text-brand-300">
              Product
            </a>
            <a href="#how" className="hover:text-brand-700 dark:hover:text-brand-300">
              How it works
            </a>
            <Link to="/privacy" className="hover:text-brand-700 dark:hover:text-brand-300">
              Privacy
            </Link>
            <Link to="/contact" className="hover:text-brand-700 dark:hover:text-brand-300">
              Contact
            </Link>
          </nav>
          <div className="flex items-center gap-2">
            <a
              href={`${APP_URL}/login`}
              className="rounded-xl px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-night-800"
            >
              Sign in
            </a>
            <a
              href={`${APP_URL}/signup`}
              className="rounded-xl bg-brand-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-brand-700"
            >
              Create account
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_50%_0%,#eef6fc_0%,transparent_70%)] dark:bg-[radial-gradient(60%_60%_at_50%_0%,#0b3e73_0%,transparent_70%)]" />
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-14 pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:pb-20 lg:pt-20">
            <div>
              <h1 className="mt-5 text-balance text-4xl font-bold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl dark:text-white">
                Turn WhatsApp groups into matched deals.
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-6 text-slate-600 sm:text-base sm:leading-7 dark:text-slate-400">
                PropSell reads the property groups you already use, extracts buyer
                requirements and listings, and shows you which ones match. It
                prepares the message.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={`${APP_URL}/signup`}
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-brand-700"
                >
                  Create account
                </a>
                <a
                  href="#how"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 hover:border-slate-300 dark:border-night-700 dark:bg-night-900 dark:text-slate-200"
                >
                  See how it works
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_20px_60px_-30px_rgba(11,92,171,0.45)] dark:border-night-700 dark:bg-night-900">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
                    LEAD
                  </span>
                  <span className="text-[10px] text-slate-400">Extracted from a group</span>
                </div>
                <p className="mt-3 text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Buyer requirement
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5 text-[10px] text-slate-600 dark:text-slate-300">
                  {['₹1.8–2.4 Cr', '3 BHK', 'Locality', 'Possession 2027'].map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full bg-slate-100 px-2 py-0.5 dark:bg-night-800"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
                <div className="mt-4 rounded-xl border border-slate-200 p-3 dark:border-night-800">
                  <div className="flex items-center gap-2">
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-600 text-white">
                      <BuildingIcon className="h-3.5 w-3.5" />
                    </span>
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                      Skyline Residency
                    </p>
                    <span className="ml-auto rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-semibold text-brand-700 dark:bg-brand-900/40 dark:text-brand-200">
                      Strong match
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="product" className="border-t border-slate-200/70 bg-slate-50/60 dark:border-night-800 dark:bg-night-900/40">
          <div className="mx-auto max-w-6xl px-5 py-14 lg:py-16">
            <h2 className="max-w-2xl text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              What PropSell does
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-400">
              Brokers already work in WhatsApp groups. PropSell adds structure
              without moving clients off WhatsApp.
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {FEATURES.map(({ title, body }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-night-800 dark:bg-night-900"
                >
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-5 text-slate-600 dark:text-slate-400">
                    {body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="how" className="mx-auto max-w-6xl px-5 py-14 lg:py-16">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            How it works
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {STEPS.map((step, index) => (
              <div key={step.title} className="relative">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-600 text-sm font-semibold text-white">
                  {index + 1}
                </span>
                <h3 className="mt-3 text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-xs leading-5 text-slate-600 dark:text-slate-400">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-slate-200/70 bg-slate-50/60 dark:border-night-800 dark:bg-night-900/40">
          <div className="mx-auto grid max-w-6xl gap-6 px-5 py-12 md:grid-cols-2">
            <div>
              <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                Your data stays yours
              </h2>
              <p className="mt-2 text-xs leading-5 text-slate-600 dark:text-slate-400">
                Each broker&apos;s groups, leads and listings are isolated from
                every other account.
              </p>
            </div>
            <ul className="list-disc space-y-2.5 pl-5 text-xs leading-5 text-slate-600 dark:text-slate-400">
              {[
                'Google Sign-In shares only your name, email address and profile picture.',
                'The WhatsApp connection is read-only. PropSell never sends messages for you.',
                'Every extracted lead and listing keeps its original message for context.',
                'AI output is a draft. You review and edit before anything is shared.',
              ].map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-14">
          <div className="flex flex-col items-start justify-between gap-5 rounded-2xl bg-brand-600 px-6 py-8 text-white sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-semibold">Ready to see your first match?</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href={`${APP_URL}/signup`}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-brand-700 hover:bg-brand-50"
              >
                Create account
              </a>
              <a
                href={`${APP_URL}/login`}
                className="rounded-xl border border-white/30 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/10"
              >
                Sign in
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200/70 dark:border-night-800">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-[11px] text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <PropsellMark className="h-5 w-5" />
            <span>© 2026 OpenStars Pvt Ltd. All rights reserved.</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy" className="hover:text-slate-700 dark:hover:text-slate-200">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-slate-700 dark:hover:text-slate-200">
              Terms of Service
            </Link>
            <Link
              to="/contact"
              className="hover:text-slate-700 dark:hover:text-slate-200"
            >
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
