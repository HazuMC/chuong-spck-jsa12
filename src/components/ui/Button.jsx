import { forwardRef } from 'react'

const variants = {
  primary: 'bg-signal text-white hover:bg-[#B40710]',
  secondary: 'border border-white/20 bg-white/[0.03] text-bone hover:border-white/45 hover:bg-white/[0.08]',
  outline: 'border border-signal/70 bg-transparent text-bone hover:bg-signal hover:text-white',
  ticket: 'border border-white/15 bg-transparent text-bone hover:border-signal hover:bg-signal hover:text-white',
  light: 'bg-bone text-ink hover:bg-white',
  quiet: 'bg-white/[0.06] text-bone hover:bg-white/[0.12]',
  ghost: 'bg-transparent text-bone hover:text-white',
}

const sizes = {
  sm: 'h-9 px-3.5 text-xs',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-sm',
  xl: 'h-14 px-7 text-sm sm:px-8 sm:text-base',
}

const Button = forwardRef(function Button(
  { as: Component = 'button', variant = 'primary', size = 'md', className = '', children, ...props },
  ref,
) {
  return (
    <Component
      ref={ref}
      {...(Component === 'button' ? { type: props.type || 'button' } : {})}
      className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[4px] font-semibold leading-none tracking-[0.01em] transition-[background-color,border-color,color,transform,opacity] duration-200 active:translate-y-px disabled:pointer-events-none disabled:opacity-45 ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  )
})

export default Button
