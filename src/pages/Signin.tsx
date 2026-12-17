import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { APP_URL } from '../lib/app'

const PILL = { background: 'rgba(255,255,255,.12)', border: 0, color: '#fff' }

export default function Signin() {
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const [going, setGoing] = useState(false)

  // The OTP is sent and checked by the app, so a valid number continues there.
  // shortcut: the app login does not read the number yet, so the broker types it again there;
  // pass it along once app.propsell.si/login accepts a prefill.
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!/^\d{10}$/.test(phone)) {
      setError('Please enter a 10-digit phone number.')
      return
    }
    setError('')
    setGoing(true)
    window.location.assign(`${APP_URL}/login`)
  }

  return (
    <div className="si">
      <div>
        <Link to="/" aria-label="Propsell home">
          <img src="/logo-full-white.png" alt="Propsell" style={{ height: 40, width: 'auto' }} />
        </Link>
        <h2 style={{ marginTop: 40, color: '#fff' }}>
          Your groups. Your matches. <span style={{ color: '#9cc4ff' }}>In minutes.</span>
        </h2>
        <p>Sign in, connect WhatsApp on the web, and the first match is a few minutes away.</p>
        <p style={{ marginTop: 24, marginBottom: 0 }}>Propsell Seamlessly Integrates with</p>
        <div className="pill" style={{ marginTop: 12 }}>
          <span style={PILL}>WhatsApp</span>
          <span style={PILL}>Gmail</span>
          <span style={PILL}>Meta</span>
        </div>
      </div>
      <div>
        <form className="f" onSubmit={submit} noValidate>
          <h2 style={{ fontSize: 34 }}>Welcome</h2>
          <label htmlFor="si-phone" style={{ display: 'block', fontWeight: 500, marginBottom: 6 }}>
            Phone Number
          </label>
          <input
            id="si-phone"
            className="t"
            inputMode="numeric"
            autoComplete="tel-national"
            maxLength={10}
            placeholder="xxxxxxxxxx"
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
            aria-invalid={!!error}
            aria-describedby="si-msg"
          />
          <p id="si-msg" role="status" style={{ color: '#004aad', fontSize: 13, margin: '8px 0', minHeight: 20 }}>
            {going ? 'Taking you to the app…' : error}
          </p>
          <button className="btn" type="submit" style={{ width: '100%', justifyContent: 'center' }} disabled={going}>
            Continue
          </button>
          <p style={{ fontSize: 12, marginTop: 20, color: '#555' }}>
            By sign in an account, you agree to our <Link to="/terms" className="h">Terms of Service</Link> and{' '}
            <Link to="/privacy" className="h">Privacy Policy</Link>
          </p>
        </form>
      </div>
    </div>
  )
}
