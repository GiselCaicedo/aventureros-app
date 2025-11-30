import { SelectHTMLAttributes, forwardRef } from 'react'
import { cn } from '@/app/lib/utils'
import { ChevronDown } from 'lucide-react'

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
  helperText?: string
  options: Array<{ value: string | number; label: string; disabled?: boolean }>
  placeholder?: string
}

// Select con diseño premium
const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, helperText, options, id, placeholder = 'Seleccionar...', ...props }, ref) => {
    const selectId = id || label?.toLowerCase().replace(/\s+/g, '-')

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={selectId}
            className="block text-sm font-medium text-[var(--foreground)] mb-2"
          >
            {label}
            {props.required && <span className="text-[var(--error)] ml-1">*</span>}
          </label>
        )}
        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            className={cn(
              'w-full px-4 py-2.5 pr-10 rounded-xl text-sm h-10 appearance-none',
              'bg-[var(--surface)] border border-[var(--border)] text-[var(--foreground)]',
              'hover:border-[var(--border-light)]',
              'focus:outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-subtle)]',
              'transition-all duration-200',
              'cursor-pointer',
              error && 'border-[var(--error)] focus:border-[var(--error)] focus:ring-[var(--error-subtle)]',
              'disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-[var(--background-subtle)]',
              className
            )}
            {...props}
          >
            <option value="">{placeholder}</option>
            {options.map((option) => (
              <option key={option.value} value={option.value} disabled={option.disabled}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--foreground-subtle)] pointer-events-none" />
        </div>
        {error && (
          <p className="mt-1.5 text-xs text-[var(--error)] flex items-center gap-1">
            <span className="inline-block w-1 h-1 rounded-full bg-[var(--error)]" />
            {error}
          </p>
        )}
        {helperText && !error && (
          <p className="mt-1.5 text-xs text-[var(--foreground-subtle)]">{helperText}</p>
        )}
      </div>
    )
  }
)

Select.displayName = 'Select'

export default Select
