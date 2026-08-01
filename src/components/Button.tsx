import { cn } from '@/lib/utils'

type ButtonVariant = 'primary' | 'secondary' | 'accent'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps {
  variant?: ButtonVariant
  size?: ButtonSize
  href?: string
  type?: 'button' | 'submit'
  children: React.ReactNode
  className?: string
  onClick?: () => void
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-[2px] font-medium cursor-pointer transition-colors duration-200 whitespace-nowrap'

const variants: Record<ButtonVariant, string> = {
  primary:   'bg-[#14130F] text-[#F5F4F0] hover:bg-[#D6291E]',
  secondary: 'bg-transparent text-[#14130F] border border-[#14130F] hover:bg-[#14130F] hover:text-[#F5F4F0]',
  accent:    'bg-[#D6291E] text-white hover:bg-[#B71F16]',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'px-4  py-2.5 text-[13px]',
  md: 'px-5  py-3   text-[14px]',
  lg: 'px-7  py-3.5 text-[15px]',
}

export function Button({ variant = 'primary', size = 'md', href, type = 'button', children, className, onClick }: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className)
  if (href) return <a href={href} className={classes} onClick={onClick}>{children}</a>
  return <button type={type} className={classes} onClick={onClick}>{children}</button>
}
