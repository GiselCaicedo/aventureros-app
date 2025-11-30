import { ButtonHTMLAttributes, forwardRef } from 'react'
import { cn } from '@/app/lib/utils'
import { Loader2 } from 'lucide-react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'success' | 'outline'
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  isLoading?: boolean
  icon?: React.ReactNode
  iconPosition?: 'left' | 'right'
}

// Botón reutilizable con diseño premium
const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({
    className,
    variant = 'primary',
    size = 'md',
    isLoading,
    icon,
    iconPosition = 'left',
    children,
    disabled,
    ...props
  }, ref) => {
    const baseStyles = 'btn inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[var(--background)] disabled:opacity-50 disabled:cursor-not-allowed'

    const variants = {
      primary: 'bg-gradient-to-r from-[var(--accent-from)] via-[var(--accent-via)] to-[var(--accent-to)] bg-[length:200%_100%] bg-left text-white hover:bg-right focus:ring-[var(--accent)]',
      secondary: 'bg-[var(--surface)] text-[var(--foreground)] border border-[var(--border)] hover:border-[var(--border-light)] hover:bg-[var(--surface-hover)] focus:ring-[var(--accent)]',
      outline: 'bg-transparent text-[var(--foreground)] border border-[var(--border)] hover:border-[var(--accent)] hover:bg-[var(--accent-subtle)] focus:ring-[var(--accent)]',
      ghost: 'text-[var(--foreground-secondary)] hover:bg-[var(--surface)] hover:text-[var(--foreground)] focus:ring-[var(--accent)]',
      danger: 'bg-[var(--error)] text-white hover:bg-red-600 focus:ring-red-500',
      success: 'bg-[var(--success)] text-white hover:bg-emerald-600 focus:ring-emerald-500',
    }

    const sizes = {
      xs: 'px-2.5 py-1 text-xs h-7',
      sm: 'px-3 py-1.5 text-sm h-8',
      md: 'px-4 py-2 text-sm h-10',
      lg: 'px-6 py-2.5 text-base h-11',
      xl: 'px-8 py-3 text-lg h-12',
    }

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            {children}
          </>
        ) : (
          <>
            {icon && iconPosition === 'left' && <span className="shrink-0">{icon}</span>}
            {children}
            {icon && iconPosition === 'right' && <span className="shrink-0">{icon}</span>}
          </>
        )}
      </button>
    )
  }
)

Button.displayName = 'Button'

export default Button
