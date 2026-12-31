import { m, useInView, useReducedMotion } from 'framer-motion'
import {
  CirclePlay,
  Copy,
  LayoutGrid,
  List,
  type LucideIcon,
  Minus,
  Radius,
  ShieldCheck,
  X,
} from 'lucide-react'
import { type ReactNode, useEffect, useRef, useState } from 'react'
import { site } from '../config/site'
import { LensMark } from './ui'

/*
 * An interactive, shortened copy of real LEAKLENS screens. Layout, wording and data follow the
 * screenshots in the application's repository, which show an invented project.
 */

type View = 'dashboard' | 'findings' | 'replay' | 'radius' | 'closure'

const views: { id: View; label: string; icon: LucideIcon; forensics?: boolean }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutGrid },
  { id: 'findings', label: 'Findings', icon: List },
  { id: 'replay', label: 'Exposure Replay', icon: CirclePlay, forensics: true },
  { id: 'radius', label: 'Blast Radius', icon: Radius, forensics: true },
  { id: 'closure', label: 'Remediation Closure', icon: ShieldCheck, forensics: true },
]

const severityColour = {
  Critical: 'bg-app-red',
  High: 'bg-app-orange',
  Medium: 'bg-app-yellow',
  Low: 'bg-app-blue',
  Resolved: 'bg-app-green',
} as const

const findings: {
  severity: 'Critical' | 'High' | 'Medium' | 'Low'
  score: number
  confidence: number
  type: string
  location: string
  status: string
}[] = [
  { severity: 'Critical', score: 83, confidence: 95, type: 'API key', location: '.env.production:5', status: 'Resolved' },
  { severity: 'High', score: 77, confidence: 65, type: 'Database password', location: '.env.production:4', status: 'Open' },
  { severity: 'High', score: 77, confidence: 95, type: 'API key', location: 'web/config.js:3', status: 'Open' },
  { severity: 'High', score: 76, confidence: 90, type: 'Database password', location: 'scripts/backup.py:4', status: 'Open' },
  { severity: 'High', score: 70, confidence: 95, type: 'Private key', location: 'keys/deploy.txt:1', status: 'Open' },
  { severity: 'Medium', score: 41, confidence: 20, type: 'Password', location: 'shop/LoginTest.java:5', status: 'Open' },
  { severity: 'Low', score: 37, confidence: 35, type: 'High-entropy string', location: 'web/config.js:6', status: 'Open' },
]

const events = [
  { kind: 'Introduced', tone: 'red', file: 'config/app.properties', date: '10 Feb 2026', commit: '41d8f07', files: 1 },
  { kind: 'Added to another file', tone: 'red', file: 'deploy/.env.production', date: '4 Mar 2026', commit: 'b20c9e5', files: 2 },
  { kind: 'Moved from another file', tone: 'grey', file: 'config/prod/app.properties', date: '15 Apr 2026', commit: '6b9dbe0', files: 3 },
  { kind: 'File changed, credential still present', tone: 'grey', file: 'config/prod/app.properties', date: '1 Jun 2026', commit: '93fa1c2', files: 3 },
  { kind: 'Removed', tone: 'green', file: 'deploy/.env.production', date: '9 Jul 2026', commit: 'e07b64d', files: 3 },
] as const

const toneColour = { red: 'bg-app-red', grey: 'bg-app-muted', green: 'bg-app-green' } as const

const factors = [
  { name: 'Current code', points: 20, max: 20, evidence: 'In 1 place in the files on disk' },
  { name: 'Files', points: 10, max: 15, evidence: '3 files contained it, now or earlier' },
  { name: 'Branches and tags', points: 10, max: 15, evidence: '5 branches or tags lead to it' },
  { name: 'Git history', points: 15, max: 15, evidence: 'Anyone with a copy of the repository can still read it' },
  { name: 'Deployment files', points: 15, max: 15, evidence: 'It was in a file for running the software' },
  { name: 'Commits', points: 3, max: 10, evidence: '8 commits contain it' },
  { name: 'Duration', points: 6, max: 10, evidence: '323 days in the code' },
]

function Panel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-lg bg-app-panel ${className}`}>{children}</div>
}

function Dot({ colour }: { colour: string }) {
  return <span aria-hidden="true" className={`inline-block size-2 shrink-0 rounded-full ${colour}`} />
}

function ViewHeader({ title, text }: { title: string; text: string }) {
  return (
    <div className="mb-4">
      <p className="text-xl font-semibold">{title}</p>
      <p className="text-app-muted">{text}</p>
    </div>
  )
}

function CaseBar() {
  return (
    <div className="mb-3 flex flex-wrap gap-2">
      <span className="rounded-md border border-[#474c56] bg-[#262a31] px-3 py-1.5">online-shop</span>
      <span className="rounded-md border border-[#474c56] bg-[#262a31] px-3 py-1.5">
        CASE-0001, Database password b327b792: Rotation stated by you
      </span>
    </div>
  )
}

function DashboardView() {
  const totals: { value: number; label: string; colour?: string }[] = [
    { value: 3, label: 'Scans' },
    { value: 8, label: 'Files' },
    { value: 11, label: 'Findings' },
    { value: 0, label: 'Critical', colour: severityColour.Critical },
    { value: 7, label: 'High', colour: severityColour.High },
    { value: 1, label: 'Medium', colour: severityColour.Medium },
    { value: 1, label: 'Low', colour: severityColour.Low },
    { value: 1, label: 'Resolved', colour: severityColour.Resolved },
  ]
  const distribution = [
    { label: 'High', count: 7, colour: severityColour.High },
    { label: 'Medium', count: 1, colour: severityColour.Medium },
    { label: 'Low', count: 1, colour: severityColour.Low },
  ]
  return (
    <>
      <ViewHeader title="Dashboard" text="Action needed: 7 high findings to fix" />
      <Panel className="grid grid-cols-4 gap-y-3 px-4 py-3 md:grid-cols-8">
        {totals.map((total) => (
          <div key={total.label}>
            <p className="text-xl font-semibold">{total.value}</p>
            <p className="flex items-center gap-1.5 text-app-muted">
              {total.colour && <Dot colour={total.colour} />}
              {total.label}
            </p>
          </div>
        ))}
      </Panel>
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        <Panel className="p-4">
          <p className="font-semibold">Risk distribution</p>
          <p className="text-app-muted">9 findings open or under review</p>
          <div className="mt-4 space-y-3">
            {distribution.map((row) => (
              <div key={row.label} className="grid grid-cols-[4.5rem_1fr_1.5rem] items-center gap-2">
                <span className="flex items-center gap-2">
                  <Dot colour={row.colour} />
                  {row.label}
                </span>
                <span className={`h-2.5 rounded-sm ${row.colour}`} style={{ width: `${(row.count / 7) * 100}%` }} />
                <span className="text-right font-semibold">{row.count}</span>
              </div>
            ))}
          </div>
        </Panel>
        <Panel className="p-4">
          <p className="font-semibold">Recent scans</p>
          <p className="text-app-muted">Oldest at the bottom</p>
          <div className="mt-3">
            {[11, 12, 11].map((count, index) => (
              <div key={index} className="flex justify-between border-t border-app-line py-2">
                <span>online-shop</span>
                <span className="text-app-muted">30 Dec 2026</span>
                <span>{count} findings</span>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </>
  )
}

function FindingsView() {
  return (
    <>
      <ViewHeader title="Findings" text="7 of 11 findings, highest score first" />
      <Panel className="overflow-hidden">
        <table className="w-full text-left">
          <thead className="text-app-muted">
            <tr>
              <th className="px-4 py-2.5 font-normal">Severity</th>
              <th className="px-2 font-normal">Score</th>
              <th className="hidden px-2 font-normal md:table-cell">Confidence</th>
              <th className="px-2 font-normal">Type</th>
              <th className="hidden px-2 font-normal sm:table-cell">Location</th>
              <th className="px-2 font-normal">Status</th>
            </tr>
          </thead>
          <tbody>
            {findings.map((finding) => (
              <tr key={finding.location} className="border-t border-app-line">
                <td className="px-4 py-2.5 whitespace-nowrap">
                  <span className="flex items-center gap-2">
                    <Dot colour={severityColour[finding.severity]} />
                    {finding.severity}
                  </span>
                </td>
                <td className="px-2 tabular-nums">{finding.score}</td>
                <td className="hidden px-2 tabular-nums md:table-cell">{finding.confidence}%</td>
                <td className="px-2">{finding.type}</td>
                <td className="hidden px-2 sm:table-cell">{finding.location}</td>
                <td className="px-2">{finding.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </>
  )
}

function ReplayView({ visible }: { visible: boolean }) {
  const last = events.length - 1
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [started, setStarted] = useState(false)
  const reducedMotion = useReducedMotion()

  // Plays once by itself when it is first seen. After that, only the buttons start it.
  useEffect(() => {
    if (!visible || started) return
    setStarted(true)
    if (reducedMotion) setIndex(2)
    else setPlaying(true)
  }, [visible, started, reducedMotion])

  useEffect(() => {
    if (!playing) return
    if (index === last) {
      setPlaying(false)
      return
    }
    const timer = window.setTimeout(() => setIndex(index + 1), 1300)
    return () => window.clearTimeout(timer)
  }, [playing, index, last])

  const go = (target: number) => {
    setStarted(true)
    setPlaying(false)
    setIndex(target)
  }
  const play = () => {
    setStarted(true)
    if (!playing && index === last) setIndex(0)
    setPlaying(!playing)
  }

  const event = events[index] ?? events[0]
  const control = 'rounded-md border border-[#474c56] px-3 py-1.5 disabled:opacity-40 enabled:hover:bg-app-active'

  return (
    <>
      <ViewHeader title="Exposure replay" text="Every commit that changed where the credential is, in order" />
      <CaseBar />
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <button type="button" className={control} disabled={index === 0} onClick={() => go(index - 1)}>
          Previous
        </button>
        <button
          type="button"
          className="w-18 rounded-md bg-app-text py-1.5 text-app hover:bg-white"
          onClick={play}
        >
          {playing ? 'Pause' : 'Play'}
        </button>
        <button type="button" className={control} disabled={index === last} onClick={() => go(index + 1)}>
          Next
        </button>
        <span className="text-app-muted">
          Event {index + 1} of {events.length}
        </span>
      </div>

      <Panel className="mb-3 px-8 py-5">
        <div className="relative flex items-center justify-between">
          <span aria-hidden="true" className="absolute inset-x-0 h-0.5 bg-[#474c56]" />
          <span
            aria-hidden="true"
            className="absolute inset-x-0 h-0.5 origin-left bg-app-text transition-transform duration-500"
            style={{ transform: `scaleX(${index / last})` }}
          />
          {events.map((item, position) => (
            <button
              key={item.commit}
              type="button"
              aria-label={`Event ${position + 1}: ${item.kind}, ${item.date}`}
              aria-current={position === index ? 'step' : undefined}
              onClick={() => go(position)}
              className="relative -m-2 grid size-7 place-items-center"
            >
              <span
                className={`size-3 rounded-full outline-offset-3 transition-[outline-color] duration-300 ${toneColour[item.tone]} ${
                  position === index ? 'outline-2 outline-app-text' : 'outline-2 outline-transparent'
                }`}
              />
            </button>
          ))}
        </div>
      </Panel>

      <div className="grid gap-3 md:grid-cols-[1fr_15rem]">
        <Panel className="overflow-hidden">
          {events.map((item, position) => (
            <div
              key={item.commit}
              className={`grid grid-cols-[1fr_auto] gap-x-3 px-4 py-2 transition-colors duration-300 sm:grid-cols-[1.25fr_1fr_5rem] ${
                position > 0 ? 'border-t border-app-line' : ''
              } ${position === index ? 'bg-[#3c414e]' : ''}`}
            >
              <span className="flex items-center gap-2">
                <Dot colour={toneColour[item.tone]} />
                {item.kind}
              </span>
              <span className="hidden sm:block">{item.file}</span>
              <span className="text-right whitespace-nowrap">{item.date}</span>
            </div>
          ))}
        </Panel>
        <Panel className="p-4">
          <p className="font-semibold">{event.kind}</p>
          <dl className="mt-2 grid grid-cols-[4rem_1fr] gap-y-1">
            <dt className="text-app-muted">File</dt>
            <dd className="break-words">{event.file}</dd>
            <dt className="text-app-muted">Date</dt>
            <dd>{event.date}</dd>
            <dt className="text-app-muted">Commit</dt>
            <dd>{event.commit}</dd>
          </dl>
          <p className="mt-3 text-app-muted">
            Up to this event it was seen in {event.files} {event.files === 1 ? 'file' : 'files'}.
          </p>
        </Panel>
      </div>
      <p className="mt-3">Now: in the current files, config/prod/app.properties:2.</p>
    </>
  )
}

function RadiusView() {
  return (
    <>
      <ViewHeader title="Blast-radius analysis" text="How far the credential spread inside the repository" />
      <CaseBar />
      <Panel className="p-4">
        <div className="flex items-center gap-4">
          <span className="text-3xl font-semibold">79</span>
          <div>
            <p className="font-semibold">Extensive spread</p>
            <p className="text-app-muted">Out of 100. It does not show whether anyone outside saw or used it.</p>
          </div>
        </div>
        <div className="mt-4 grid gap-x-8 gap-y-3.5 md:grid-cols-2">
          {factors.map((factor) => (
            <div key={factor.name}>
              <p className="flex justify-between">
                {factor.name}
                <span className="font-semibold tabular-nums">
                  {factor.points} / {factor.max}
                </span>
              </p>
              <div className="my-1 h-1 rounded bg-app-active">
                <div className="h-full rounded bg-[#a3a8b3]" style={{ width: `${(factor.points / factor.max) * 100}%` }} />
              </div>
              <p className="text-app-muted">{factor.evidence}</p>
            </div>
          ))}
        </div>
      </Panel>
    </>
  )
}

function ClosureView() {
  const facts = [
    { name: 'Rotation', value: 'Stated by you', text: 'Only you can know this. LEAKLENS never contacts the service.' },
    { name: 'Current files', value: 'Present', text: 'Checked on disk by an investigation.', alert: true },
    { name: 'Git history', value: 'Present', text: 'Checked in this copy, not on servers or in forks.', alert: true },
  ]
  const states = ['Detected', 'Investigating', 'Rotation requested', 'Rotation stated by you', 'Current-code absence verified', 'Historical cleanup required', 'Historical cleanup verified', 'Closed']
  return (
    <>
      <ViewHeader title="Remediation closure" text="What you state and what LEAKLENS verified are kept apart" />
      <CaseBar />
      <Panel className="grid gap-4 p-4 md:grid-cols-3">
        {facts.map((fact) => (
          <div key={fact.name}>
            <p className="text-app-muted">{fact.name}</p>
            <p className={`font-semibold ${fact.alert ? 'text-[#f08a99]' : ''}`}>{fact.value}</p>
            <p className="text-app-muted">{fact.text}</p>
          </div>
        ))}
      </Panel>
      <ul className="my-3 flex flex-wrap gap-2">
        {states.map((state) => (
          <li
            key={state}
            className={`rounded-full px-3 py-1 ${
              state === 'Rotation stated by you' ? 'bg-app-text font-semibold text-app' : 'bg-app-panel text-app-muted'
            }`}
          >
            {state}
          </li>
        ))}
      </ul>
      <Panel className="p-4">
        <p className="font-semibold">Next step</p>
        <p className="mt-1">Remove the old value from the code, then investigate again to verify it.</p>
        <p className="mt-1 text-app-muted">
          Before you can close the case: The current files still contain the credential.
        </p>
      </Panel>
    </>
  )
}

export function ProductPreview() {
  const [view, setView] = useState<View>('replay')
  const frame = useRef<HTMLDivElement>(null)
  const visible = useInView(frame, { once: true, amount: 0.35 })

  return (
    <figure className="mt-14 lg:mt-16">
      <m.div
        ref={frame}
        data-reveal
        initial={{ opacity: 0, y: 36 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.2, 0.7, 0.2, 1] }}
        className="overflow-hidden rounded-xl border border-[#343940] bg-app font-app text-[0.8125rem] leading-snug text-app-text shadow-[0_40px_90px_-30px_#000]"
      >
        <div aria-hidden="true" className="flex h-9 items-center justify-between bg-[#0f1013] pl-3 text-app-muted">
          <span className="flex items-center gap-2 text-xs">
            <LensMark size={14} />
            LEAKLENS
          </span>
          <span className="flex">
            {[Minus, Copy, X].map((Icon, index) => (
              <span key={index} className="grid h-9 w-11 place-items-center">
                <Icon size={index === 1 ? 11 : 14} />
              </span>
            ))}
          </span>
        </div>

        <div className="lg:grid lg:grid-cols-[13.5rem_1fr]">
          <div className="border-app-line bg-app-panel max-lg:border-b lg:flex lg:flex-col lg:border-r lg:p-3">
            <div className="mb-5 hidden items-center gap-3 px-2 pt-2 lg:flex">
              <LensMark size={26} />
              <div>
                <p className="text-base leading-tight font-semibold">LEAKLENS</p>
                <p className="text-xs text-app-muted">Credential exposure</p>
              </div>
            </div>
            <div role="group" aria-label="Screens in this preview" className="flex gap-1 overflow-x-auto p-2 lg:flex-col lg:p-0">
              {views.map(({ id, label, icon: Icon, forensics }, index) => (
                <div key={id} className="contents">
                  {forensics && !views[index - 1]?.forensics && (
                    <p className="mt-3 mb-1 hidden px-3 text-xs font-semibold text-app-muted lg:block">LEAKLENS FORENSICS</p>
                  )}
                  <button
                    type="button"
                    aria-pressed={view === id}
                    onClick={() => setView(id)}
                    className={`flex shrink-0 items-center gap-3 rounded-md px-3 py-2.5 text-left -outline-offset-2 transition-colors ${
                      view === id ? 'bg-app-active text-app-text' : 'text-app-muted hover:text-app-text'
                    }`}
                  >
                    <Icon aria-hidden="true" size={16} />
                    {label}
                  </button>
                </div>
              ))}
            </div>
            <p className="mt-auto hidden px-3 pb-1 text-xs lg:block">
              <span className="block text-app-green">All components ready</span>
              <span className="text-app-muted">Version {site.storeVersion}</span>
            </p>
          </div>

          <div className="min-h-[41rem] p-4 sm:min-h-[33rem] sm:p-6">
            {view === 'dashboard' && <DashboardView />}
            {view === 'findings' && <FindingsView />}
            {view === 'replay' && <ReplayView visible={visible} />}
            {view === 'radius' && <RadiusView />}
            {view === 'closure' && <ClosureView />}
          </div>
        </div>
      </m.div>
      <figcaption className="mt-4 text-[0.95rem] text-muted">
        Try it: this is an interactive, shortened version of five LEAKLENS screens. The project and its findings
        are invented.
      </figcaption>
    </figure>
  )
}
