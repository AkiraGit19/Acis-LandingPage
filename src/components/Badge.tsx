import { cn } from '@/lib/utils'

type BadgeVariant = 'white' | 'outline' | 'dark'

interface BadgeProps {
  variant?: BadgeVariant
  children: React.ReactNode
  className?: string
}

const base = 'inline-flex items-center px-[9px] py-1 rounded-[2px] font-mono text-[7.5px] uppercase tracking-[0.1em]'

const variants: Record<BadgeVariant, string> = {
  white:   'bg-white text-[#0D0D0D]',
  outline: 'bg-transparent text-white/60 border border-white/20',
  dark:    'bg-[#1A1A1A] text-white/40',
}

export function Badge({ variant = 'outline', children, className }: BadgeProps) {
  return <span className={cn(base, variants[variant], className)}>{children}</span>
}
