import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'primary' | 'secondary' | 'ghost' | 'ink'

const base =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-[transform,background-color,box-shadow,color] duration-300 disabled:opacity-50 disabled:cursor-not-allowed'

const variants: Record<Variant, string> = {
  primary: 'btn-jelly sheen',
  secondary: 'glass text-ink hover:bg-white/80 hover:-translate-y-0.5',
  ghost: 'border border-ink/25 bg-transparent text-ink hover:border-ink/50 hover:bg-white/50',
  ink: 'sheen bg-ink text-porcelain shadow-[0_10px_24px_-10px_rgba(59,47,63,0.6)] hover:-translate-y-0.5',
}

interface CommonProps {
  variant?: Variant
  className?: string
  children: ReactNode
}

export function Button({
  variant = 'primary',
  className = '',
  children,
  ...rest
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </button>
  )
}

export function ButtonLink({
  to,
  variant = 'primary',
  className = '',
  children,
}: CommonProps & { to: string }) {
  return (
    <Link to={to} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  )
}

/** For tel:, sms: and external links. */
export function ButtonA({
  variant = 'primary',
  className = '',
  children,
  ...rest
}: CommonProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </a>
  )
}
