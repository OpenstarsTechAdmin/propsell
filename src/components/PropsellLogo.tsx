export function PropsellMark({ className = 'h-8 w-8' }: { className?: string }) {
  return <img src="/logo-mark.png" alt="Propsell" className={`object-contain ${className}`} />
}

export default function PropsellLogo({ className = '' }: { className?: string }) {
  // The white variant is the brand's dark-background logo (blue mark, white text).
  return (
    <>
      <img
        src="/logo-full.png"
        alt="Propsell"
        className={`h-8 w-auto object-contain dark:hidden ${className}`}
      />
      <img
        src="/logo-full-white.png"
        alt="Propsell"
        className={`hidden h-8 w-auto object-contain dark:block ${className}`}
      />
    </>
  )
}
