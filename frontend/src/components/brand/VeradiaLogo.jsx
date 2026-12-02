import logo from '../../assets/brand/veradia-logo.svg'
import logoWhite from '../../assets/brand/veradia-logo-white.svg'
import symbol from '../../assets/brand/veradia-symbol.svg'

const SOURCES = {
  // Violet symbol + navy wordmark — for light backgrounds
  full: logo,
  // Violet symbol + white wordmark — for navy / dark backgrounds
  'full-white': logoWhite,
  // Symbol only — collapsed sidebar, avatars, tight spaces
  symbol,
}

export default function VeradiaLogo({ variant = 'full', className = '' }) {
  return (
    <img
      src={SOURCES[variant] || SOURCES.full}
      alt="Veradia"
      className={className}
      draggable={false}
    />
  )
}
