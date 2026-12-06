export function PropsellMark({ className = 'h-8 w-8' }: { className?: string }) {
  return <img src="/logo-mark.svg" alt="Propsell" className={`object-contain ${className}`} />
}

export default function PropsellLogo({ className = '' }: { className?: string }) {
  return (
    <img
      src="/logo-full.svg"
      alt="Propsell"
      className={`h-8 w-auto object-contain dark:brightness-0 dark:invert ${className}`}
    />
  )
}
