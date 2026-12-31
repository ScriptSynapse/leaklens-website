import { m, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { Reveal } from './ui'

const masked = '••••••••'

const commits = [
  {
    name: 'Commit A',
    hash: 'a41c9e2',
    title: 'Secret introduced',
    line: `db.password=${masked}`,
    current: { found: true, text: 'Credential in config/app.properties' },
    history: { found: true, text: 'Readable in 1 commit' },
    note: 'A password is committed together with a new configuration file.',
  },
  {
    name: 'Commit B',
    hash: '7d03b5f',
    title: 'Secret remains in history',
    line: `db.password=${masked}`,
    current: { found: true, text: 'Credential in config/app.properties' },
    history: { found: true, text: 'Readable in 2 commits' },
    note: 'Work goes on. Every new commit carries the same file, password included.',
  },
  {
    name: 'Commit C',
    hash: 'e92f610',
    title: 'Secret removed from current file',
    line: 'db.password=${DB_PASSWORD}',
    current: { found: false, text: 'No credential found' },
    history: { found: true, text: 'Still readable in commits A and B' },
    note: 'The file is clean, but A and B have not changed. Anyone with a clone can still open them.',
  },
] as const

export function ProblemSection() {
  const [selected, setSelected] = useState(0)
  const [touched, setTouched] = useState(false)
  const panel = useRef<HTMLDivElement>(null)
  const visible = useInView(panel, { once: true, amount: 0.6 })
  const reducedMotion = useReducedMotion()

  // Walks from A to C once. Choosing a commit stops it.
  useEffect(() => {
    if (!visible || touched || selected === commits.length - 1) return
    const timer = window.setTimeout(
      () => setSelected(reducedMotion ? commits.length - 1 : selected + 1),
      reducedMotion ? 0 : 1800,
    )
    return () => window.clearTimeout(timer)
  }, [visible, touched, selected, reducedMotion])

  const commit = commits[selected] ?? commits[0]
  const results = [
    { name: 'Scan of the current files', ...commit.current },
    { name: 'Investigation of the Git history', ...commit.history },
  ]

  return (
    <section aria-labelledby="problem-title" className="section border-t border-line bg-surface">
      <div className="shell">
        <Reveal className="grid gap-x-16 gap-y-6 lg:grid-cols-2">
          <h2 id="problem-title" className="heading">
            Deleting a secret doesn’t erase its history.
          </h2>
          <div className="lead space-y-4">
            <p>
              A credential gets committed by accident. Someone notices and deletes the line. The current file is
              clean, but Git keeps the earlier versions, and every clone made since then has them too.
            </p>
            <p>
              A scan that reads only today’s files has nothing left to report. To know where the secret has been,
              you have to look at the commits.
            </p>
          </div>
        </Reveal>

        <Reveal className="mt-14">
          <div ref={panel} className="overflow-hidden rounded-xl border border-line bg-card">
            <div className="relative px-5 pt-7 pb-5 sm:px-10 sm:pt-10 sm:pb-7">
              <div
                aria-hidden="true"
                className="absolute top-[2.6rem] bottom-12 left-[1.95rem] w-0.5 overflow-hidden bg-line sm:top-[3.19rem] sm:right-10 sm:bottom-auto sm:left-13 sm:h-0.5 sm:w-auto"
              >
                <m.div
                  className="h-full w-full origin-top bg-critical sm:origin-left"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                />
              </div>
              <ol className="relative grid gap-5 sm:grid-cols-[1fr_1fr_1fr_auto] sm:gap-6">
                {commits.map((item, index) => (
                  <li key={item.hash}>
                    <button
                      type="button"
                      aria-pressed={index === selected}
                      onClick={() => {
                        setTouched(true)
                        setSelected(index)
                      }}
                      className="group flex w-full gap-4 rounded text-left sm:flex-col"
                    >
                      <span
                        aria-hidden="true"
                        className={`mt-1 size-6 shrink-0 rounded-full border-[6px] border-card transition-[box-shadow,background-color] duration-300 sm:mt-0 ${
                          index === 2 ? 'bg-moss' : 'bg-critical'
                        } ${index === selected ? 'shadow-[0_0_0_2px_var(--color-text)]' : 'group-hover:shadow-[0_0_0_2px_#4b574e]'}`}
                      />
                      <span>
                        <span className="block text-[0.95rem] text-muted">
                          {item.name} <span className="font-mono text-[0.85rem]">{item.hash}</span>
                        </span>
                        <span
                          className={`block font-display text-xl leading-tight font-semibold transition-colors ${index === selected ? 'text-text' : 'text-muted group-hover:text-text'}`}
                        >
                          {item.title}
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
                <li className="flex gap-4 sm:max-w-44 sm:flex-col">
                  <span
                    aria-hidden="true"
                    className="mt-1 size-6 shrink-0 rounded-full border-2 border-dashed border-critical bg-card sm:mt-0"
                  />
                  <span>
                    <span className="block text-[0.95rem] text-muted">Today</span>
                    <span className="block font-display text-xl leading-tight font-semibold text-critical">
                      Historical exposure may still remain
                    </span>
                  </span>
                </li>
              </ol>
            </div>

            <div className="grid border-t border-line lg:grid-cols-2">
              <div className="border-line p-5 max-lg:border-b sm:p-10 lg:border-r">
                <p className="text-[0.95rem] text-muted">
                  <span className="font-mono text-[0.9rem] text-text">config/app.properties</span> at {commit.name}
                </p>
                <pre className="mt-4 overflow-x-auto rounded-md bg-ink py-4 font-mono text-[0.9rem] leading-7">
                  <code>
                    <span className="block px-4 text-muted">db.host=db.internal</span>
                    <span
                      className={`block border-l-2 px-3.5 ${
                        commit.current.found ? 'border-critical bg-critical/15 text-text' : 'border-moss bg-moss/15 text-text'
                      }`}
                    >
                      {commit.line}
                    </span>
                    <span className="block px-4 text-muted">db.pool.size=10</span>
                  </code>
                </pre>
                <p className="mt-4 text-muted sm:min-h-14">{commit.note}</p>
              </div>
              <dl className="flex flex-col justify-center gap-7 p-5 sm:p-10">
                {results.map((result) => (
                  <div key={result.name}>
                    <dt className="text-muted">{result.name}</dt>
                    <dd
                      className={`font-display text-[1.6rem] leading-tight font-semibold tracking-[-0.02em] ${
                        result.found ? 'text-critical' : 'text-moss'
                      }`}
                    >
                      {result.text}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <p className="mt-5 max-w-3xl text-[0.975rem] text-muted">
            Illustration with an invented repository. Replacing an exposed credential is what makes it safe.
            Rewriting history helps afterwards, but it cannot reach copies that already exist.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
