import { Link } from 'react-router'
import { cn } from '@/lib/cn'

export function LogoMark({ className }: { className?: string }) {
  return (
    <img
      src="/favicon.svg"
      className={cn('size-8', className)}
      alt=""
      aria-hidden="true"
    />
  )
}

interface LogoProps {
  className?: string
  tone?: 'light' | 'dark'
  onClick?: () => void
}

export function Logo({ className, tone = 'light', onClick }: LogoProps) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className={cn('inline-flex min-h-11 items-center gap-2.5', className)}
      aria-label="Diplopharma — home"
    >
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span
          translate="no"
          className={cn(
            'notranslate font-display text-[1.0625rem] font-semibold tracking-[-0.02em]',
            tone === 'dark' ? 'text-white' : 'text-ink',
          )}
        >
          Diplopharma
        </span>
        <span
          className={cn(
            'mt-1 text-[0.625rem] font-medium tracking-[0.22em] uppercase',
            tone === 'dark' ? 'text-brand-200' : 'text-muted',
          )}
        >
          Pharmaceutical
        </span>
      </span>
    </Link>
  )
}
