import { AnimatePresence, m } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { links, navigation } from '../config/site'
import { ExternalLink, GitHubMark, StoreButton, Wordmark } from './ui'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggle.current?.focus()
    }
    const onPointerDown = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false)
    }
    const desktop = window.matchMedia('(min-width: 64rem)')
    const onResize = () => desktop.matches && setOpen(false)

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    desktop.addEventListener('change', onResize)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
      desktop.removeEventListener('change', onResize)
    }
  }, [open])

  return (
    <header ref={header} className="sticky top-0 z-50 border-b border-line bg-ink/95 backdrop-blur-sm">
      <div className="shell flex h-17 items-center justify-between gap-2 sm:gap-4">
        <a href="#top" aria-label="LEAKLENS, back to top" className="rounded">
          <Wordmark />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-8 text-[0.975rem] text-muted">
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="rounded py-2 transition-colors hover:text-text">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <ExternalLink
            href={links.github}
            className="hidden h-10 items-center gap-2 rounded-lg px-3 text-[0.95rem] font-semibold text-muted transition-colors hover:text-text sm:inline-flex"
          >
            <GitHubMark size={18} />
            GitHub
          </ExternalLink>
          <StoreButton size="small">Download</StoreButton>
          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
            className="-mr-2 grid size-11 place-items-center rounded-lg lg:hidden"
          >
            {open ? <X aria-hidden="true" size={24} /> : <Menu aria-hidden="true" size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16 }}
            className="absolute inset-x-0 top-full border-b border-line bg-ink lg:hidden"
          >
            <ul className="shell py-3">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block py-3 font-display text-2xl font-semibold"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="mt-2 border-t border-line pt-2">
                <ExternalLink href={links.github} className="flex items-center gap-3 py-3 font-semibold">
                  <GitHubMark />
                  GitHub
                </ExternalLink>
              </li>
            </ul>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
