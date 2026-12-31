import { AppWindow, Code, HardDrive, Tag } from 'lucide-react'
import { ProductPreview } from './ProductPreview'
import { GitHubButton, StoreButton } from './ui'

const indicators = [
  { icon: Tag, label: 'Free' },
  { icon: Code, label: 'Open Source' },
  { icon: HardDrive, label: 'Local-First' },
  { icon: AppWindow, label: 'Windows Desktop Application' },
]

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="pt-14 pb-20 sm:pt-20 lg:pb-28">
      <div className="shell">
        <p className="text-sm font-semibold tracking-[0.06em] text-accent">NOW AVAILABLE ON MICROSOFT STORE</p>
        <h1
          id="hero-title"
          className="mt-5 max-w-[17ch] text-[clamp(2.2rem,11vw,2.7rem)] sm:text-[clamp(2.7rem,7.4vw,5.75rem)] leading-[0.97] tracking-[-0.045em]"
        >
          Your secrets shouldn’t be hiding in your Git history.
        </h1>

        <div className="mt-9 grid items-end gap-x-16 gap-y-9 lg:grid-cols-[minmax(0,1fr)_auto]">
          <p className="lead max-w-[42rem]">
            LEAKLENS helps developers discover exposed credentials, investigate their history across Git
            repositories and understand the potential impact. Find the exposure. Follow the evidence. Track the
            remediation.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <StoreButton>Download for Windows</StoreButton>
            <GitHubButton>Explore on GitHub</GitHubButton>
          </div>
        </div>

        <ul className="mt-9 flex flex-wrap gap-x-7 gap-y-2.5 text-[0.95rem] text-muted">
          {indicators.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2">
              <Icon aria-hidden="true" size={16} className="text-moss" />
              {label}
            </li>
          ))}
        </ul>

        <ProductPreview />
      </div>
    </section>
  )
}
