import { HTMLAttributes } from 'react'
import { cn } from '@/app/lib/utils'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'error' | 'info' | 'secondary'
  size?: 'sm' | 'md' | 'lg'
  dot?: boolean
}

// Badge premium con múltiples variantes
export function Badge({
  className,
  variant = 'default',
  size = 'md',
  dot = false,
  children,
  ...props
}: BadgeProps) {
  const variants = {
    default: 'bg-[var(--surface-elevated)] text-[var(--foreground-secondary)] border border-[var(--border)]',
    primary: 'bg-[var(--accent-subtle)] text-[var(--accent)] border border-[var(--accent)]/20',
    secondary: 'bg-[var(--surface-hover)] text-[var(--foreground-muted)] border border-[var(--border-light)]',
    success: 'bg-[var(--success-subtle)] text-[var(--success)] border border-[var(--success)]/20',
    warning: 'bg-[var(--warning-subtle)] text-[var(--warning)] border border-[var(--warning)]/20',
    error: 'bg-[var(--error-subtle)] text-[var(--error)] border border-[var(--error)]/20',
    info: 'bg-[var(--info-subtle)] text-[var(--info)] border border-[var(--info)]/20',
  }

  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-xs',
    lg: 'px-3 py-1.5 text-sm',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full font-medium transition-all',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {dot && (
        <span className={cn(
          'w-1.5 h-1.5 rounded-full',
          variant === 'primary' && 'bg-[var(--accent)]',
          variant === 'success' && 'bg-[var(--success)]',
          variant === 'warning' && 'bg-[var(--warning)]',
          variant === 'error' && 'bg-[var(--error)]',
          variant === 'info' && 'bg-[var(--info)]',
          variant === 'default' && 'bg-[var(--foreground-subtle)]',
          variant === 'secondary' && 'bg-[var(--foreground-muted)]',
        )} />
      )}
      {children}
    </span>
  )
}
