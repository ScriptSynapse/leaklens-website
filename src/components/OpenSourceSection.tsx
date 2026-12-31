import { ArrowUpRight } from 'lucide-react'
import { links, site } from '../config/site'
import { ExternalLink, GitHubButton, Reveal } from './ui'

const destinations = [
  { title: 'GitHub repository', text: 'Overview, documentation and changelog', href: links.github },
  { title: 'Source code', text: 'The Java code of the application', href: links.source },
  { title: 'Issues', text: 'Known problems and open questions', href: links.issues },
  { title: 'Feature requests', text: 'Describe what you are missing', href: links.newIssue },
  { title: 'Contributions', text: 'Set up the project and open a pull request', href: links.contributing },
  { title: 'Security reporting', text: 'Report a vulnerability privately', href: links.securityReporting },
  { title: 'Licence', text: `${site.licence}, free to use and change`, href: links.licence },
]

export function OpenSourceSection() {
  return (
    <section id="open-source" aria-labelledby="open-source-title" className="section border-t border-line bg-surface">
      <Reveal className="shell grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.25fr]">
        <div>
          <h2 id="open-source-title" className="heading">Transparent by design.</h2>
          <p className="lead mt-5">
            LEAKLENS is an open-source project. You don’t have to take this page’s word for how it handles your
            code: read it, build it, and tell us what to improve.
          </p>
          <div className="mt-9">
            <GitHubButton>Explore the source code</GitHubButton>
          </div>
        </div>
        <ul className="border-t border-line">
          {destinations.map((item) => (
            <li key={item.title} className="border-b border-line">
              <ExternalLink
                href={item.href}
                className="group grid grid-cols-[1fr_auto] items-center gap-x-4 py-4 sm:grid-cols-[12rem_1fr_auto]"
              >
                <span className="font-display text-xl font-semibold transition-colors group-hover:text-accent">
                  {item.title}
                </span>
                <span className="text-muted max-sm:row-start-2">{item.text}</span>
                <ArrowUpRight aria-hidden="true" size={20} className="text-muted transition-colors group-hover:text-accent" />
              </ExternalLink>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
