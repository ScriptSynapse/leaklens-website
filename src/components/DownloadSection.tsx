import { AppWindow, Code, Store, Tag } from 'lucide-react'
import { site } from '../config/site'
import { GitHubButton, LensMark, Reveal, StoreButton } from './ui'

const facts = [
  { icon: Store, title: 'Microsoft Store', text: 'Installed and updated by the Store' },
  { icon: AppWindow, title: 'Windows desktop application', text: `${site.operatingSystem}, 64-bit` },
  { icon: Tag, title: 'Free', text: 'No purchases and no advertising' },
  { icon: Code, title: 'Open source', text: `${site.licence} licence` },
]

export function DownloadSection() {
  return (
    <section id="download" aria-labelledby="download-title" className="section border-t border-line">
      <Reveal className="shell">
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <span className="grid size-20 place-items-center rounded-2xl bg-app-panel">
              <LensMark size={52} />
            </span>
            <h2 id="download-title" className="heading mt-8">Get started with LEAKLENS.</h2>
            <p className="lead mt-5">
              Download LEAKLENS from the Microsoft Store and start investigating credential exposure across your
              projects.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <StoreButton>Get LEAKLENS</StoreButton>
              <GitHubButton>View source code on GitHub</GitHubButton>
            </div>
          </div>
          <ul className="self-end border-t border-line">
            {facts.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex items-center gap-5 border-b border-line py-5">
                <Icon aria-hidden="true" size={24} strokeWidth={1.75} className="shrink-0 text-moss" />
                <div>
                  <p className="font-semibold">{title}</p>
                  <p className="text-[0.975rem] text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  )
}
