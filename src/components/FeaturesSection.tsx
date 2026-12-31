import type { ReactNode } from 'react'
import closure from '../assets/screens/closure.webp'
import findings from '../assets/screens/findings.webp'
import radius from '../assets/screens/radius.webp'
import replay from '../assets/screens/replay.webp'
import report from '../assets/screens/report.webp'
import { Reveal } from './ui'

function Card({ title, children, visual, className = '' }: { title: string; children: ReactNode; visual: ReactNode; className?: string }) {
  return (
    <Reveal className={`flex min-w-0 ${className}`}>
      <article className="group flex w-full min-w-0 flex-col overflow-hidden rounded-xl border border-line bg-card transition-colors duration-200 hover:border-[#46574b]">
        <div className="p-6 sm:p-8">
          <h3 className="text-[1.65rem] leading-tight tracking-[-0.02em]">{title}</h3>
          <div className="mt-3 max-w-[34rem] space-y-3 text-muted">{children}</div>
        </div>
        <div className="mt-auto">{visual}</div>
      </article>
    </Reveal>
  )
}

interface ScreenProps {
  src: string
  alt: string
  width: number
  height: number
  /** Height of the visible part. The rest of the screenshot runs out of the card. */
  frame: string
  /** Keeps the text in the screenshot readable on narrow screens. */
  minWidth: string
}

function Screen({ src, alt, width, height, frame, minWidth }: ScreenProps) {
  return (
    <div className={`ml-6 overflow-hidden rounded-tl-lg border-t border-l border-[#343940] bg-app-panel sm:ml-8 ${frame}`}>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className={`h-auto w-full max-w-none origin-top-left transition-transform duration-500 motion-safe:group-hover:scale-[1.015] ${minWidth}`}
      />
    </div>
  )
}

const credentialTypes = ['API keys', 'Database passwords', 'Authentication tokens', 'Private keys', 'JWT secrets', 'Connection strings']

/** Drawn, because the application's repository has no screenshot of this screen. */
function LineageIllustration() {
  const box = { fill: '#101411', stroke: '#36423a' }
  return (
    <svg
      role="img"
      aria-label="Illustration: one fingerprint is linked to three files, and the files to commits and branches"
      viewBox="0 0 440 250"
      className="block w-full px-6 pb-7 font-mono text-[12px] sm:px-8"
    >
      <g fill="none" stroke="#6faf83" strokeWidth="1.5">
        <path d="M122 125 C150 125 142 45 170 45M122 125H170M122 125C150 125 142 205 170 205" />
        <path d="M336 45H360M336 125H360M336 205H360" stroke="#4b574e" />
      </g>
      <rect x="1" y="98" width="121" height="54" rx="6" fill="#b6f36b" />
      <text x="14" y="121" fill="#090b0a">fingerprint</text>
      <text x="14" y="139" fill="#090b0a" fontWeight="600">b327b792</text>
      {[
        { y: 45, file: 'app.properties', commit: '41d8f07' },
        { y: 125, file: '.env.production', commit: 'b20c9e5' },
        { y: 205, file: 'prod/app.properties', commit: '6b9dbe0' },
      ].map((node) => (
        <g key={node.file}>
          <rect x="170" y={node.y - 20} width="166" height="40" rx="6" {...box} />
          <text x="182" y={node.y + 4} fill="#f1f5f0">{node.file}</text>
          <rect x="360" y={node.y - 20} width="79" height="40" rx="6" {...box} />
          <text x="372" y={node.y + 4} fill="#929c93">{node.commit}</text>
        </g>
      ))}
    </svg>
  )
}

export function FeaturesSection() {
  return (
    <section id="features" aria-labelledby="features-title" className="section border-t border-line">
      <div className="shell">
        <Reveal>
          <h2 id="features-title" className="heading">More than secret detection.</h2>
          <p className="lead mt-5">
            Don’t just find leaked secrets. Investigate their exposure: where they have been, how far they spread
            and what is left to do.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          <Card
            title="Credential Detection"
            className="lg:col-span-7"
            visual={
              <Screen
                src={findings}
                width={1008}
                height={538}
                frame="h-64 sm:h-72"
                minWidth="min-w-[36rem]"
                alt="LEAKLENS findings table with severity, score, confidence, type, location and status of each finding"
              />
            }
          >
            <p>Identify potentially exposed credentials, each with a risk score that lists its reasons.</p>
            <ul className="flex flex-wrap gap-2 pt-1 text-[0.95rem] text-text">
              {credentialTypes.map((type) => (
                <li key={type} className="rounded border border-line bg-surface px-2.5 py-1">{type}</li>
              ))}
            </ul>
          </Card>

          <Card title="Secret Lineage" className="lg:col-span-5" visual={<LineageIllustration />}>
            <p>
              Correlate related occurrences using protected fingerprints. The same detected secret is recognised
              across the investigated repository, even under another name.
            </p>
          </Card>

          <Card
            title="Blast-Radius Analysis"
            className="lg:col-span-5"
            visual={
              <Screen
                src={radius}
                width={886}
                height={681}
                frame="h-72 sm:h-80"
                minWidth="min-w-[30rem] lg:min-w-0"
                alt="Blast radius of 79 out of 100, with points for current code, files, branches, Git history and deployment files"
              />
            }
          >
            <p>
              Analyse repository evidence to help prioritise potentially affected files, commits and locations.
            </p>
            <p className="border-l-2 border-warning pl-3 text-[0.95rem] text-text">
              This is an evidence-based estimate for prioritising. It is not proof of external compromise or
              exploitability.
            </p>
          </Card>

          <Card
            title="Exposure Replay"
            className="lg:col-span-7"
            visual={
              <Screen
                src={replay}
                width={1008}
                height={473}
                frame="h-64 sm:h-80"
                minWidth="min-w-[36rem]"
                alt="Exposure Replay timeline with five events: introduced, added to another file, moved, changed and removed"
              />
            }
          >
            <p>
              Investigate how a detected secret appeared across Git history. Step through the relevant commits,
              with file locations and the evidence available for each one.
            </p>
          </Card>

          <Card
            title="Remediation Verification"
            className="lg:col-span-7"
            visual={
              <Screen
                src={closure}
                width={1466}
                height={300}
                frame="h-44"
                minWidth="min-w-[52rem]"
                alt="Remediation Closure: rotation is stated by the user, while current files and Git history are checked by an investigation"
              />
            }
          >
            <p>Track remediation actions and compare follow-up scans to see what is new and what is gone.</p>
            <p>
              Your statements and verified results stay apart. “I rotated this key” is recorded as stated by you:
              LEAKLENS checks your files and history, but it cannot verify that a provider revoked a credential.
            </p>
          </Card>

          <Card
            title="Exposure Casebook"
            className="lg:col-span-5"
            visual={
              <Screen
                src={report}
                width={909}
                height={1286}
                frame="h-60 bg-white"
                minWidth="min-w-[26rem]"
                alt="First page of a LEAKLENS PDF report with scan details and findings by severity"
              />
            }
          >
            <p>
              Organise investigation evidence into structured cases with notes and a history. Generate redacted
              PDF and CSV reports that leave out the detected values.
            </p>
          </Card>
        </div>
        <p className="mt-6 text-[0.95rem] text-muted">
          Screenshots are from the application and show an invented project. Secret Lineage is an illustration.
        </p>
      </div>
    </section>
  )
}
