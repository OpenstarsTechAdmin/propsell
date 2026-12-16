export function PropsellMark({ className = 'h-8 w-8' }: { className?: string }) {
  return <img src="/logo-mark.png" alt="Propsell" className={`object-contain ${className}`} />
}

/** The site has no dark mode; the footer uses /logo-full-white.png directly on black. */
export default function PropsellLogo({ className = '' }: { className?: string }) {
  return <img src="/logo-full.png" alt="Propsell" className={`h-8 w-auto object-contain ${className}`} />
}
