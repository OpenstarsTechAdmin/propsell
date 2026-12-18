import { LOGIN_URL } from '../lib/app'

export default function CtaBand() {
  return (
    <section>
      <div className="w rv band c">
        <h2>
          Your next deal may already be <span className="h">sitting in a group.</span>
        </h2>
        <p className="lead">Free tokens on sign-up. First match in minutes.</p>
        <a className="btn" href={LOGIN_URL}>
          Start free →
        </a>
      </div>
    </section>
  )
}
