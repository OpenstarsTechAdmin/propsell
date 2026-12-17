import { Link } from 'react-router-dom'

export default function CtaBand() {
  return (
    <section className="dk c">
      <div className="w rv">
        <h2>
          Your next deal may already be <span className="h">sitting in a group.</span>
        </h2>
        <p className="lead">Free tokens on sign-up. First match in minutes.</p>
        <Link className="btn wh" to="/signin">
          Start free →
        </Link>
      </div>
    </section>
  )
}
