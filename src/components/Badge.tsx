import { cn } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  className?: string
  dot?: boolean
}

/** Hobbes-style capsule label used above section headlines */
export function Badge({ children, className, dot = true }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10.5px] tracking-[0.02em] text-white/55',
        'bg-white/[0.04] border border-white/10 backdrop-blur',
        className,
      )}
      style={{ fontFamily: 'Space Grotesk, sans-serif' }}
    >
      {dot && <span className="w-1.5 h-1.5 rounded-full bg-white/50" />}
      {children}
    </span>
  )
}
