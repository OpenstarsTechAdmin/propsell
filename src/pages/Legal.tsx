import { useEffect, type ReactNode } from 'react'
import { Link } from 'react-router-dom'

import PropsellLogo from '../components/PropsellLogo'
import { APP_URL } from '../lib/app'

const UPDATED = '3 November 2026'
const CONTACT = 'tech@openstars.in'

function LegalLayout({ title, children }: { title: string; children: ReactNode }) {
  useEffect(() => {
    document.title = `${title} · PropSell`
  }, [title])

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
            <a
              href={`${APP_URL}/login`}
              className="hover:text-brand-700 dark:hover:text-brand-300"
            >
              Sign in
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-10">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          {title}
        </h1>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Last updated: {UPDATED}
        </p>
        <div className="mt-8 space-y-7">{children}</div>
        <p className="mt-10 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-5 text-slate-600 dark:border-night-800 dark:bg-night-900 dark:text-slate-400">
          Questions about this page? Email{' '}
          <a
            href={`mailto:${CONTACT}`}
            className="font-medium text-brand-600 hover:underline dark:text-brand-300"
          >
            {CONTACT}
          </a>
          .
        </p>
      </main>

      <footer className="border-t border-slate-200/70 dark:border-night-800">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 px-5 py-5 text-[11px] text-slate-500 dark:text-slate-400">
          <span>© 2026 OpenStars Pvt Ltd.</span>
          <div className="flex items-center gap-5">
            <Link to="/contact" className="hover:text-slate-700 dark:hover:text-slate-200">
              Contact
            </Link>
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

function H2({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
      {children}
    </h2>
  )
}

function P({ children }: { children: ReactNode }) {
  return (
    <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">{children}</p>
  )
}

function List({ items }: { items: ReactNode[] }) {
  return (
    <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-6 text-slate-600 dark:text-slate-400">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  )
}

export function Privacy() {
  return (
    <LegalLayout title="Privacy Policy">
      <section>
        <H2>Who we are</H2>
        <P>
          PropSell is a workspace for real-estate brokers. It reads the WhatsApp
          groups a broker already works in, extracts buyer requirements and property
          listings, and helps the broker match and share them. This policy explains
          what we collect, why we collect it, and the choices you have. It applies to
          the PropSell web app and the WhatsApp listener that connects to it.
        </P>
      </section>

      <section>
        <H2>Information you give us</H2>
        <List
          items={[
            'Account details: your name, email address and password. Passwords are stored only as one-way hashes.',
            'Google Sign-In: if you sign in with Google we receive your name, email address and profile picture. We do not receive your Google password, and we do not request access to Gmail, Drive, Calendar or any other Google service.',
            'Broker content: notes you write, lead statuses, message drafts you edit and your share history.',
            'WhatsApp content: after you link an account, we receive messages from the chats you select, including sender names, phone numbers and message text. Media is recorded only as a type; we do not download or store the media files.',
          ]}
        />
      </section>

      <section>
        <H2>Information collected automatically</H2>
        <P>
          We keep a session cookie so you stay signed in, and we record basic
          technical data such as IP address, timestamps and error logs to operate and
          secure the service. We do not use advertising or cross-site tracking
          cookies.
        </P>
      </section>

      <section>
        <H2>How we use information</H2>
        <List
          items={[
            'To create your account, sign you in and keep your session secure.',
            'To extract leads and listings from captured messages and to match them against each other.',
            'To draft the outreach messages you review before sending.',
            'To provide support, prevent abuse and meet legal obligations.',
          ]}
        />
        <P>
          We do not sell personal data. We do not use your data for advertising, and
          we do not use your content to train our own AI models.
        </P>
      </section>

      <section>
        <H2>AI processing</H2>
        <P>
          Message text and broker notes may be sent to our AI provider, OpenAI, to
          extract structured records and to answer questions you ask in the workspace.
          Our provider processes that content under its API terms on our behalf. AI
          output can be incomplete or wrong, so every extraction stays next to its
          original message for you to check. If you use voice input, the audio
          recording is sent to our AI provider, OpenAI, for transcription; the
          recording is not kept after it is transcribed.
        </P>
      </section>

      <section>
        <H2>Google user data</H2>
        <P>
          PropSell&apos;s use and transfer to any other app of information received
          from Google APIs will adhere to the{' '}
          <a
            href="https://developers.google.com/terms/api-services-user-data-policy"
            target="_blank"
            rel="noreferrer"
            className="font-medium text-brand-600 hover:underline dark:text-brand-300"
          >
            Google API Services User Data Policy
          </a>
          , including the Limited Use requirements. Google user data is used only to
          sign you in and is never sold, used for advertising, or shared with third
          parties except as needed to run the service.
        </P>
      </section>

      <section>
        <H2>When we share information</H2>
        <List
          items={[
            'Service providers that host the app, deliver email, run AI extraction and support Google Sign-In. They may process data only on our instructions.',
            'Legal requests or obligations, or to protect the rights and safety of PropSell, our users or others.',
            'A business transfer, if PropSell is merged or acquired, subject to this policy.',
          ]}
        />
        <P>
          Some providers process data outside India. Where required, transfers rely on
          appropriate safeguards.
        </P>
      </section>

      <section>
        <H2>WhatsApp</H2>
        <P>
          You link WhatsApp by scanning a QR code with your own account, using
          WhatsApp&apos;s device-linking feature. The connection is read-only:
          PropSell never sends messages on your behalf. You can unlink at any time from
          WhatsApp&apos;s linked devices or from PropSell Settings. PropSell is not
          affiliated with, endorsed by or sponsored by WhatsApp LLC or Meta Platforms,
          Inc.
        </P>
      </section>

      <section>
        <H2>Retention</H2>
        <P>
          Captured messages, leads and listings stay in your workspace until you delete
          them or close your account. Verification and password-reset codes expire
          within ten minutes, and sessions expire automatically. If you ask us to
          delete your account, we remove your data within 30 days, except records we
          must keep by law.
        </P>
      </section>

      <section>
        <H2>Security</H2>
        <P>
          Traffic is served over HTTPS, passwords are hashed, secrets are stored
          encrypted, and every account can only reach its own records. No system is
          perfectly secure; if you believe your account has been compromised, contact
          us immediately.
        </P>
      </section>

      <section>
        <H2>Your choices and rights</H2>
        <P>
          You can review and correct your account details, edit or delete broker
          content, disconnect WhatsApp in Settings, and ask us for a copy or deletion
          of your data. To make a request, email {CONTACT}. You can also withdraw
          consent at any time, though that may end your ability to use the service.
        </P>
      </section>

      <section>
        <H2>Children</H2>
        <P>PropSell is a business tool and is not intended for anyone under 18.</P>
      </section>

      <section>
        <H2>Changes to this policy</H2>
        <P>
          If this policy changes, we will update this page and the date above. Material
          changes will be communicated in the app or by email.
        </P>
      </section>
    </LegalLayout>
  )
}

export function Terms() {
  return (
    <LegalLayout title="Terms of Service">
      <section>
        <H2>Agreement</H2>
        <P>
          These terms govern your use of PropSell. By creating an account or using the
          service, you agree to them. If you use PropSell for a business, you confirm
          that you are authorised to accept these terms for that business.
        </P>
      </section>

      <section>
        <H2>The service</H2>
        <P>
          PropSell helps real-estate brokers capture messages from WhatsApp groups they
          choose, extract leads and listings with AI, match them, and prepare outreach
          messages. Features may change, improve or be withdrawn over time.
        </P>
      </section>

      <section>
        <H2>Your account</H2>
        <List
          items={[
            'Provide accurate account information and keep it up to date.',
            'Keep your password and devices secure; you are responsible for activity under your account.',
            'Do not share one account between several people without our permission.',
          ]}
        />
      </section>

      <section>
        <H2>Connecting WhatsApp</H2>
        <List
          items={[
            'Only connect accounts and groups you own or are authorised to access.',
            'You are responsible for having a lawful basis to process the messages and phone numbers of the people in those groups.',
            'Use the connection in line with WhatsApp’s and Meta’s terms. PropSell is not affiliated with WhatsApp LLC or Meta Platforms, Inc.',
            'The connection is read-only and can be removed at any time.',
            'We may suspend a connection that appears to be used for spam, bulk unsolicited messaging or other abuse.',
          ]}
        />
      </section>

      <section>
        <H2>Acceptable use</H2>
        <List
          items={[
            'Do not use PropSell to send spam, unsolicited bulk messages, or anything unlawful, misleading or infringing.',
            'Do not attempt to access another broker’s data, probe the service, or bypass rate limits and authentication.',
            'Do not reverse engineer, resell or copy the service without our written permission.',
          ]}
        />
      </section>

      <section>
        <H2>Your content</H2>
        <P>
          You keep ownership of the content you bring to PropSell, including your notes
          and the messages you capture. You grant us a limited licence to host,
          process, display and back up that content solely to operate the service for
          you. You are responsible for the content and for the consents it requires.
        </P>
      </section>

      <section>
        <H2>AI-generated output</H2>
        <P>
          Extraction, matching and message drafts are generated automatically and may
          be inaccurate, incomplete or out of date. Review every record and message
          before you rely on it or send it. You are responsible for the messages you
          choose to send.
        </P>
      </section>

      <section>
        <H2>Third-party services</H2>
        <P>
          PropSell relies on services such as Google Sign-In, OpenAI and WhatsApp. Your
          use of those services is also governed by their terms, and we are not
          responsible for their availability or content.
        </P>
      </section>

      <section>
        <H2>Availability and changes</H2>
        <P>
          We work to keep PropSell available, but the service is provided on an
          &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis. We may modify,
          suspend or discontinue parts of the service, and we will give reasonable
          notice of material changes where we can.
        </P>
      </section>

      <section>
        <H2>Termination</H2>
        <P>
          You can stop using PropSell at any time. We may suspend or terminate access
          if these terms are violated, if required by law, or to protect the service
          and its users. Data is handled after termination as described in the Privacy
          Policy.
        </P>
      </section>

      <section>
        <H2>Disclaimers and liability</H2>
        <P>
          PropSell is not a party to any transaction between you and your clients and
          does not provide legal, financial or valuation advice. To the maximum extent
          permitted by law, we exclude implied warranties and are not liable for
          indirect or consequential loss, lost profits, or loss of data arising from
          your use of the service.
        </P>
      </section>

      <section>
        <H2>Governing law</H2>
        <P>
          These terms are governed by the laws of India, and disputes are subject to
          the courts of competent jurisdiction in India.
        </P>
      </section>

      <section>
        <H2>Contact</H2>
        <P>Questions about these terms can be sent to {CONTACT}.</P>
      </section>
    </LegalLayout>
  )
}
