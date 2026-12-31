import { links, site } from '../config/site'
import { ExternalLink, Wordmark } from './ui'

const groups = [
  {
    title: 'Product',
    items: [
      { label: 'Microsoft Store', href: links.store },
      { label: 'Documentation', href: links.documentation },
      { label: 'GitHub', href: links.github },
    ],
  },
  {
    title: 'Trust',
    items: [
      { label: 'Privacy Policy', href: links.privacyPolicy },
      { label: 'Security Reporting', href: links.securityReporting },
      { label: 'Licence', href: links.licence },
    ],
  },
]

export function Footer() {
  return (
    <footer className="shell py-16">
      <div className="grid gap-12 md:grid-cols-[1fr_auto_auto] md:gap-20">
        <div>
          <Wordmark />
          <p className="mt-4 max-w-[26rem] text-muted">
            Credential exposure detection and Git history forensics for Windows. Free, open source and local-first.
          </p>
        </div>
        {groups.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <p className="font-semibold">{group.title}</p>
            <ul className="mt-3 space-y-1">
              {group.items.map((item) => (
                <li key={item.label}>
                  <ExternalLink href={item.href} className="inline-block py-1 text-muted transition-colors hover:text-text">
                    {item.label}
                  </ExternalLink>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="mt-14 border-t border-line pt-6 text-[0.95rem] text-muted">
        <p>
          © {site.copyrightYear} {site.copyrightHolder}. Released under the {site.licence} licence.
        </p>
        <p className="mt-1">
          Microsoft, Windows and Microsoft Store are trademarks of the Microsoft group of companies.
        </p>
      </div>
    </footer>
  )
}
