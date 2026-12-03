import { Link } from 'react-router'
import { cn } from '@/lib/cn'

export function LogoMark({ className }: { className?: string }) {
  return (
    <img
      src="/images/diplo-mark.png"
      className={cn('size-8', className)}
      alt=""
      aria-hidden="true"
    />
  )
}

interface LogoProps {
  className?: string
  onClick?: () => void
}

export function Logo({ className, onClick }: LogoProps) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className={cn('inline-flex min-h-11 items-center', className)}
      aria-label="Diplopharma — home"
    >
      <img
        src="/images/diplo-logo.png"
        className="h-10 w-auto"
        alt=""
        aria-hidden="true"
      />
    </Link>
  )
}
