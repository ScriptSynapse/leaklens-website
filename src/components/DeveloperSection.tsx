import { Check, CircleDashed } from 'lucide-react'
import { links, site } from '../config/site'
import { ExternalLink, Reveal } from './ui'

const available = [
  'Local project scanning',
  'Git history investigation',
  'Exposure timelines',
  'Secret lineage',
  'Blast-radius analysis',
  'Remediation tracking',
  'Investigation casebooks',
  'PDF and CSV reports',
]

const planned = [
  'Command-line interface',
  'Git pre-commit integration',
  'VS Code integration',
  'CI/CD workflows',
  'SARIF output',
  'Custom detection rules',
]

export function DeveloperSection() {
  return (
    <section aria-labelledby="developers-title" className="section border-t border-line bg-surface">
      <div className="shell">
        <Reveal>
          <h2 id="developers-title" className="heading max-w-[18ch]">
            Built for developers who take security seriously.
          </h2>
          <p className="lead mt-5">
            LEAKLENS is a complete desktop application today. Integrations for the terminal, the editor and the
            build come next.
          </p>
        </Reveal>

        <Reveal className="mt-14 grid gap-5 lg:grid-cols-[1.6fr_1fr]">
          <div className="rounded-xl border border-line bg-card p-6 sm:p-10">
            <h3 className="text-2xl tracking-[-0.02em]">Available now</h3>
            <p className="mt-1 text-muted">In the Microsoft Store version, {site.storeVersion}</p>
            <ul className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {available.map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-[1.1rem]">
                  <Check aria-hidden="true" size={20} strokeWidth={2.6} className="shrink-0 text-accent" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-dashed border-[#4b574e] p-6 sm:p-10">
            <h3 className="text-2xl tracking-[-0.02em]">On the roadmap</h3>
            <p className="mt-1 text-muted">Not in the Store version yet</p>
            <ul className="mt-8 space-y-3 text-muted">
              {planned.map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <CircleDashed aria-hidden="true" size={18} className="shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <p className="mt-6 text-[0.975rem] text-muted">
          Roadmap work happens in the{' '}
          <ExternalLink href={links.github} className="text-text underline decoration-moss underline-offset-4 hover:decoration-accent">
            public repository
          </ExternalLink>
          . Plans can change, and there are no release dates.
        </p>
      </div>
    </section>
  )
}
