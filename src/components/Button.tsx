import { cn } from '@/lib/utils'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps {
  variant?: ButtonVariant
  size?: ButtonSize
  href?: string
  children: React.ReactNode
  className?: string
  onClick?: () => void
}

const base = 'inline-flex items-center justify-center font-semibold uppercase tracking-[0.08em] transition-opacity hover:opacity-80 cursor-pointer'

const variants: Record<ButtonVariant, string> = {
  primary:   'bg-white text-[#0D0D0D] rounded-[3px]',
  secondary: 'bg-transparent text-white border border-white/25 rounded-[3px]',
  ghost:     'bg-transparent text-white/40 underline underline-offset-4 font-normal tracking-[0.06em]',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-[10px]',
  md: 'px-[22px] py-[11px] text-[11px]',
  lg: 'px-8 py-4 text-[12px]',
}

export function Button({ variant = 'primary', size = 'md', href, children, className, onClick }: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className)
  if (href) return <a href={href} className={classes}>{children}</a>
  return <button className={classes} onClick={onClick}>{children}</button>
}
