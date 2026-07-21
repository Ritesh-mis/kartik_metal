import React from 'react'
import { Slot } from '@radix-ui/react-slot'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'secondary' | 'outline' | 'ghost' | 'destructive'
  size?: 'default' | 'sm' | 'lg' | 'icon'
  asChild?: boolean
}

export function Button({ 
  className, 
  variant = 'default', 
  size = 'default', 
  asChild = false,
  ...props 
}: ButtonProps) {
  const Comp = asChild ? Slot : 'button'
  
  const baseClasses = 'relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl font-semibold tracking-[0.01em] transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]'
  
  const variantClasses = {
    default: 'bg-primary text-primary-foreground shadow-lg shadow-primary/20 hover:-translate-y-0.5 hover:bg-[#11632F] hover:shadow-xl hover:shadow-primary/25',
    secondary: 'bg-secondary text-secondary-foreground shadow-sm hover:-translate-y-0.5 hover:bg-white hover:shadow-md',
    outline: 'border border-border bg-background/90 text-foreground shadow-sm backdrop-blur-sm hover:-translate-y-0.5 hover:bg-accent hover:shadow-md',
    ghost: 'text-foreground hover:bg-accent hover:text-accent-foreground',
    destructive: 'bg-red-500 text-white shadow-lg shadow-red-500/20 hover:-translate-y-0.5 hover:bg-red-600 hover:shadow-xl'
  }
  
  const sizeClasses = {
    default: 'h-11 px-5 py-2.5 text-sm',
    sm: 'h-9 px-3.5 text-sm',
    lg: 'h-12 px-6 text-base',
    icon: 'h-11 w-11'
  }

  return (
    <Comp
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className || ''}`}
      {...props}
    />
  )
}
