import { links } from '../config/site'
import { ExternalLink, Reveal } from './ui'

const stages = [
  {
    number: '01',
    title: 'Scan',
    text: 'Select a local project or Git repository. LEAKLENS examines the selected scope for potentially exposed credentials.',
    result: 'A list of findings with file, line, confidence and risk score',
  },
  {
    number: '02',
    title: 'Investigate',
    text: 'Inspect findings, historical exposure, related occurrences and repository evidence.',
    result: 'A timeline, lineage and blast radius for each credential',
  },
  {
    number: '03',
    title: 'Remediate',
    text: 'Track remediation, perform follow-up scans and document the outcome.',
    result: 'A case with your statements, the verified results and a report',
  },
]

export function WorkflowSection() {
  return (
    <section id="how-it-works" aria-labelledby="workflow-title" className="section border-t border-line bg-surface">
      <div className="shell">
        <Reveal>
          <h2 id="workflow-title" className="heading">From discovery to remediation.</h2>
        </Reveal>
        <Reveal className="relative mt-14">
          <span
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[1.45rem] w-0.5 bg-[#36423a] md:top-[1.45rem] md:right-0 md:bottom-auto md:left-0 md:h-0.5 md:w-auto"
          />
          <ol className="relative grid gap-12 md:grid-cols-3 md:gap-10">
            {stages.map((stage) => (
              <li key={stage.number} className="flex gap-6 md:block">
                <span
                  aria-hidden="true"
                  className="grid size-12 shrink-0 place-items-center rounded-full border-2 border-moss bg-surface font-display text-lg font-semibold text-accent"
                >
                  {stage.number}
                </span>
                <div className="md:mt-7">
                  <h3 className="text-3xl tracking-[-0.02em]">{stage.title}</h3>
                  <p className="mt-3 text-muted">{stage.text}</p>
                  <p className="mt-5 border-t border-line pt-4 text-[0.975rem]">
                    <span className="text-muted">You get: </span>
                    {stage.result}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
        <p className="mt-14 text-[0.975rem] text-muted">
          Investigating Git history requires{' '}
          <ExternalLink href={links.gitForWindows} className="text-text underline decoration-moss underline-offset-4 hover:decoration-accent">
            Git for Windows
          </ExternalLink>
          , which is not included. Everything else works without it.
        </p>
      </div>
    </section>
  )
}
