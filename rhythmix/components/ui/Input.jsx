'use client'

import { forwardRef, useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { cn } from '@/lib/utils'

const Input = forwardRef(function Input(
  { label, error, icon: Icon, type = 'text', className, ...props }, ref
) {
  const [showPassword, setShowPassword] = useState(false)
  const isPassword = type === 'password'

  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-sm font-medium text-text-secondary">
          {label}
        </label>
      )}
      <div className="relative group">
        {Icon && (
          <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted 
            group-focus-within:text-accent-primary transition-colors" />
        )}
        <input
          ref={ref}
          type={isPassword && showPassword ? 'text' : type}
          className={cn(
            'w-full h-11 rounded-xl bg-surface-container-lowest text-text-primary text-sm',
            'border border-border-subtle placeholder:text-text-muted',
            'focus:outline-none focus:border-accent-primary/40 focus:shadow-[0_0_0_3px_rgba(155,93,229,0.1)]',
            'transition-all duration-200',
            Icon ? 'pl-10' : 'pl-4',
            isPassword ? 'pr-10' : 'pr-4',
            error && 'border-error/50 focus:border-error/50 focus:shadow-[0_0_0_3px_rgba(255,107,107,0.1)]',
            className
          )}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted 
              hover:text-text-primary transition-colors"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        )}
      </div>
      {error && <p className="text-xs text-error">{error}</p>}
    </div>
  )
})

export default Input
