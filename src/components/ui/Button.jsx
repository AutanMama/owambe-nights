import { Loader2 } from 'lucide-react'

const VARIANTS = {
  gold: 'bg-gold text-on-gold hover:brightness-110',
  outline: 'border border-line text-ink hover:border-ink',
  ghost: 'text-ink hover:bg-sunk',
}

const SIZES = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-12 px-6 text-[15px]',
  lg: 'h-14 px-7 text-base',
}

export default function Button({ as: Component = 'button', variant = 'gold', size = 'md', loading = false, className = '', children, disabled, ...props }) {
  const isButton = Component === 'button'
  return (
    <Component
      className={`inline-flex items-center gap-2 rounded-full font-semibold whitespace-nowrap transition disabled:cursor-not-allowed disabled:opacity-40 ${
        className.includes('justify-') ? '' : 'justify-center'
      } ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      disabled={isButton ? disabled || loading : undefined}
      type={isButton ? props.type ?? 'button' : undefined}
      {...props}
    >
      {loading && <Loader2 className="size-4 animate-spin" aria-hidden />}
      {children}
    </Component>
  )
}
