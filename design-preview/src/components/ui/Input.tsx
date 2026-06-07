import { cn } from '../../lib/utils'
import { Search, X } from 'lucide-react'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  icon?: React.ReactNode
  action?: React.ReactNode
}

export function Input({ label, error, icon, action, className, ...props }: InputProps) {
  return (
    <div className="w-full">
      {label && <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">{label}</label>}
      <div className="relative flex items-center">
        {icon && <span className="absolute left-3 text-[var(--text-tertiary)]">{icon}</span>}
        <input
          className={cn(
            'w-full h-10 px-3 rounded-lg bg-[var(--bg-secondary)] border text-[var(--text-primary)] text-sm placeholder:text-[var(--text-tertiary)] transition-all',
            icon && 'pl-10',
            action && 'pr-24',
            error ? 'border-[#FF4D6A]' : 'border-[var(--border-default)] focus:border-[#6C47FF] focus:shadow-brand',
            'focus:outline-none',
            className
          )}
          {...props}
        />
        {action && <div className="absolute right-2">{action}</div>}
      </div>
      {error && <p className="mt-1.5 text-xs text-[#FF4D6A]">{error}</p>}
    </div>
  )
}

export function SearchInput({ value, onChange, placeholder = 'Search...' }: { value?: string; onChange?: (v: string) => void; placeholder?: string }) {
  return (
    <Input
      icon={<Search className="w-4 h-4" />}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      action={value ? (
        <button onClick={() => onChange?.('')} className="p-1 text-[var(--text-tertiary)] hover:text-[var(--text-primary)]">
          <X className="w-4 h-4" />
        </button>
      ) : undefined}
    />
  )
}

export function Textarea({ label, error, className, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string; error?: string }) {
  return (
    <div className="w-full">
      {label && <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">{label}</label>}
      <textarea
        className={cn(
          'w-full min-h-[80px] px-3 py-2 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-default)] text-[var(--text-primary)] text-sm resize-y focus:outline-none focus:border-[#6C47FF] focus:shadow-brand',
          className
        )}
        {...props}
      />
      {error && <p className="mt-1.5 text-xs text-[#FF4D6A]">{error}</p>}
    </div>
  )
}
