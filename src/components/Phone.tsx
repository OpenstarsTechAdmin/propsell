import { useEffect, useRef, useState, type ReactNode } from 'react'
import Icon from './Icon'

const reduceMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** True while the element is on screen. */
export function useInView<T extends Element>() {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return [ref, inView] as const
}

/**
 * Steps 0..last on a timer while `run` is true, holds the last step for `hold` ms, then
 * starts again. Under reduced motion it shows the last step and never moves.
 */
export function useLoop(last: number, run: boolean, every = 1100, hold = 3200) {
  const [step, setStep] = useState(0)
  useEffect(() => {
    if (reduceMotion()) {
      setStep(last)
      return
    }
    if (!run) return
    const t = window.setTimeout(() => setStep((s) => (s >= last ? 0 : s + 1)), step >= last ? hold : every)
    return () => clearTimeout(t)
  }, [step, run, last, every, hold])
  return step
}

export function Device({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`device ${className}`}>
      <div className="status" aria-hidden="true">
        <span>9:41</span>
        <span className="notch" />
        <span className="sig">
          <i />
          <i />
          <i />
        </span>
      </div>
      {children}
    </div>
  )
}

/** A push notification as the phone shows it, sliding in from the top. */
export function Push({ title, body }: { title: ReactNode; body: ReactNode }) {
  return (
    <div className="push" role="status">
      <div className="push-head">
        <img src="/logo-mark.png" alt="" />
        <span>Propsell</span>
        <span className="push-time">now</span>
      </div>
      <b>{title}</b>
      <span>{body}</span>
    </div>
  )
}

/** Top of the Propsell app's Feed tab: logo, avatar, title, search and filter pills. */
export function AppBar() {
  return (
    <div className="appbar">
      <div className="appbar-top">
        <img src="/logo-full.png" alt="Propsell" />
        <span className="me" />
      </div>
      <div className="appbar-title">
        <b>Records Feed</b>
        <span>
          <Icon name="sync" size={11} /> Sync
        </span>
      </div>
      <div className="appbar-search">
        <Icon name="search" size={13} /> Search leads or properties
      </div>
      <div className="appbar-pills">
        {['All', 'Leads', 'Properties', 'Closed'].map((p, i) => (
          <span key={p} className={i === 0 ? 'on' : undefined}>
            {p}
          </span>
        ))}
      </div>
    </div>
  )
}

/** The app's bottom tabs, Feed selected. */
export function TabBar() {
  const tabs: [string, 'home' | 'chat' | 'chart' | 'gear'][] = [
    ['Feed', 'home'],
    ['Chats', 'chat'],
    ['Analytics', 'chart'],
    ['Settings', 'gear'],
  ]
  return (
    <div className="tabbar" aria-hidden="true">
      {tabs.map(([t, icon], i) => (
        <span key={t} className={i === 0 ? 'on' : undefined}>
          <Icon name={icon} size={17} />
          {t}
        </span>
      ))}
    </div>
  )
}

const initials = (s: string) =>
  s
    .split(/[\s·]+/)
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('')

/** A feed row in the style of the mobile app's NotificationRow. */
export function FeedRow({
  title,
  line,
  badge,
  children,
}: {
  title: string
  line?: string
  badge?: string
  children?: ReactNode
}) {
  return (
    <div className="frow">
      <div className="frow-top">
        <span className="av">{initials(title)}</span>
        <div>
          <b>{title}</b>
          {line && <span>{line}</span>}
        </div>
        <span className="t">now</span>
      </div>
      {children}
      {badge && (
        <div className="frow-bottom">
          <span className="tag-b">{badge}</span>
        </div>
      )}
    </div>
  )
}
