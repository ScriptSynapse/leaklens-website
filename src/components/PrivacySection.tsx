import { links } from '../config/site'
import { ExternalLink, Reveal } from './ui'

const principles = [
  { title: 'Local-first processing', text: 'Scans and investigations run on your computer, without an account.' },
  { title: 'No source-code uploads', text: 'The core scanning workflow never sends your files anywhere.' },
  { title: 'No automatic credential validation', text: 'LEAKLENS does not contact the service a credential belongs to.' },
  { title: 'No intentional plaintext storage', text: 'Findings are designed to be saved without the detected value.' },
  { title: 'Protected fingerprints and masked previews', text: 'A keyed fingerprint recognises the same secret again without its value.' },
  { title: 'Only the locations you select', text: 'A scan stays in the folder you chose and does not follow links out of it.' },
]

const record: { action: string; name: string; value: string; tone?: 'kept' | 'dropped' }[] = [
  { action: 'read', name: 'file', value: 'app.properties, line 2' },
  { action: 'saved', name: 'preview', value: '••••••••', tone: 'kept' },
  { action: 'saved', name: 'fingerprint', value: 'b327b792… (keyed)', tone: 'kept' },
  { action: 'saved', name: 'location', value: 'path, line, commit', tone: 'kept' },
  { action: 'not saved', name: 'detected value', value: 'left out by design', tone: 'dropped' },
  { action: 'not saved', name: 'file contents', value: 'left out by design', tone: 'dropped' },
  { action: 'not sent', name: 'everything above', value: 'stays on this computer', tone: 'dropped' },
]

export function PrivacySection() {
  return (
    <section id="privacy" aria-labelledby="privacy-title" className="section border-t border-line">
      <div className="shell">
        <Reveal>
          <h2 id="privacy-title" className="text-[clamp(2.5rem,7vw,5.25rem)] leading-[0.98] tracking-[-0.04em]">
            Your source code stays yours.
          </h2>
          <p className="lead mt-6">Security tools should not become another source of exposure.</p>
        </Reveal>

        <div className="mt-14 grid items-start gap-x-16 gap-y-12 lg:grid-cols-[1.15fr_1fr]">
          <Reveal className="min-w-0">
            <figure className="overflow-hidden rounded-xl border border-[#36423a] bg-[#050705] font-mono text-[0.9rem]">
              <figcaption className="border-b border-line px-5 py-3.5 text-muted sm:px-7">
                What happens to one finding
              </figcaption>
              <dl className="px-5 py-4 sm:px-7 sm:py-6">
                {record.map((row) => (
                  <div
                    key={row.name}
                    className="grid grid-cols-[6rem_1fr] gap-x-4 py-2.5 leading-6 sm:grid-cols-[6rem_10rem_1fr]"
                  >
                    <dt className="contents">
                      <span
                        className={
                          row.tone === 'kept' ? 'text-accent' : row.tone === 'dropped' ? 'text-critical' : 'text-muted'
                        }
                      >
                        {row.action}
                      </span>
                      <span>{row.name}</span>
                    </dt>
                    <dd className="text-muted max-sm:col-start-2">{row.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="border-t border-line px-5 py-4 leading-6 text-muted sm:px-7">
                <span className="text-accent">0</span> network connections opened by LEAKLENS, as described in its
                privacy policy
                <span aria-hidden="true" className="ml-2 inline-block h-4 w-2 translate-y-0.5 bg-accent" />
              </p>
            </figure>
            <p className="mt-5 text-[0.975rem] text-muted">
              Good to know: the saved history is not encrypted, so anyone who can use your Windows account can
              read it. It includes file paths, and names and email addresses of commit authors. The{' '}
              <ExternalLink href={links.privacyPolicy} className="text-text underline decoration-moss underline-offset-4 hover:decoration-accent">
                privacy policy
              </ExternalLink>{' '}
              lists everything.
            </p>
          </Reveal>

          <Reveal>
            <ul className="space-y-6">
              {principles.map((principle) => (
                <li key={principle.title}>
                  <h3 className="text-xl leading-snug">{principle.title}</h3>
                  <p className="mt-1 text-muted">{principle.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
