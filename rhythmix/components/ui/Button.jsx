'use client'

import { cn } from '@/lib/utils'

const variants = {
  primary: 'gradient-primary text-white hover:shadow-lg hover:shadow-accent-primary/25 active:scale-[0.98]',
  secondary: 'bg-surface-container-high text-text-primary border border-border-subtle hover:bg-bg-overlay hover:border-border-strong',
  ghost: 'text-text-secondary hover:text-text-primary hover:bg-bg-elevated',
  danger: 'bg-error/15 text-error border border-error/20 hover:bg-error/25',
  gold: 'gradient-gold text-bg-base font-semibold hover:shadow-lg hover:shadow-accent-gold/25',
  outline: 'border border-accent-primary/30 text-accent-primary hover:bg-accent-primary/10',
}

const sizes = {
  sm: 'h-8 px-3 text-xs rounded-lg gap-1.5',
  md: 'h-10 px-5 text-sm rounded-xl gap-2',
  lg: 'h-12 px-7 text-base rounded-xl gap-2.5',
  xl: 'h-14 px-9 text-lg rounded-2xl gap-3',
}

export default function Button({
  children, variant = 'primary', size = 'md', className, disabled, loading, icon: Icon, ...props
}) {
  return (
    <button
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center font-medium transition-all duration-200 cursor-pointer',
        'disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {loading ? (
        <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : Icon ? (
        <Icon className="w-4 h-4" />
      ) : null}
      {children}
    </button>
  )
}
