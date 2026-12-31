import { m } from 'framer-motion'
import { Download } from 'lucide-react'
import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { links } from '../config/site'

/** Every link that leaves the site goes through here, so the security attributes are never forgotten. */
export function ExternalLink({ children, ...props }: ComponentPropsWithoutRef<'a'>) {
  return (
    <a {...props} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}

const button =
  'inline-flex items-center justify-center gap-2.5 rounded-lg font-semibold whitespace-nowrap transition duration-150 active:translate-y-px'
const sizes = { small: 'h-10 px-4 text-[0.95rem] max-[24rem]:px-3 max-[24rem]:[&_svg]:hidden', large: 'h-13 px-6 text-[1.05rem]' }

interface ButtonProps {
  children: ReactNode
  size?: keyof typeof sizes
  /** Colours for use on the accent-coloured background. */
  inverted?: boolean
}

/** The only download button. It always leads to the official Microsoft Store listing. */
export function StoreButton({ children, size = 'large', inverted = false }: ButtonProps) {
  return (
    <ExternalLink
      href={links.store}
      className={`${button} ${sizes[size]} ${
        inverted
          ? 'bg-ink text-text hover:bg-card focus-visible:outline-ink'
          : 'bg-accent text-ink hover:bg-[#c9fa8b]'
      }`}
    >
      <Download aria-hidden="true" size={size === 'small' ? 17 : 20} strokeWidth={2.4} />
      {children}
    </ExternalLink>
  )
}

export function GitHubButton({ children, size = 'large', inverted = false }: ButtonProps) {
  return (
    <ExternalLink
      href={links.github}
      className={`${button} ${sizes[size]} border ${
        inverted
          ? 'border-ink/40 text-ink hover:border-ink focus-visible:outline-ink'
          : 'border-[#3a463d] text-text hover:border-moss hover:bg-card'
      }`}
    >
      <GitHubMark size={size === 'small' ? 17 : 20} />
      {children}
    </ExternalLink>
  )
}

export function GitHubMark({ size = 20 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 16 16" fill="currentColor">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  )
}

/** The lens from the application's icon. */
export function LensMark({ size = 24 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="40 40 220 220" fill="none">
      <circle cx="129" cy="129" r="70" stroke="#e6e7ea" strokeWidth="24" />
      <path d="m182 182 59 59" stroke="#e6e7ea" strokeWidth="24" strokeLinecap="round" />
      <circle cx="129" cy="129" r="28" fill="#c9445a" />
    </svg>
  )
}

export function Wordmark() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LensMark size={26} />
      <span className="font-display text-[1.2rem] font-bold tracking-[0.02em]">LEAKLENS</span>
      <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
    </span>
  )
}

/** Reveals a block once, when it scrolls into view. */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <m.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </m.div>
  )
}
