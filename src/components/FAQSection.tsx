import { m } from 'framer-motion'
import { Plus } from 'lucide-react'
import { type ReactNode, useState } from 'react'
import { links, site } from '../config/site'
import { ExternalLink, Reveal } from './ui'

function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <ExternalLink href={href} className="text-text underline decoration-moss underline-offset-4 hover:decoration-accent">
      {children}
    </ExternalLink>
  )
}

const questions: { question: string; answer: ReactNode }[] = [
  {
    question: 'What is LEAKLENS?',
    answer:
      'A Windows desktop application that finds credentials left in source code and investigates their exposure. It shows where a secret appeared in Git history, how far it spread inside the repository, and what is left to do.',
  },
  {
    question: 'Is LEAKLENS free?',
    answer: 'Yes. There are no purchases in the application and no advertising.',
  },
  {
    question: 'Where can I download LEAKLENS?',
    answer: (
      <>
        From the <TextLink href={links.store}>Microsoft Store</TextLink>. It runs on 64-bit {site.operatingSystem}.
      </>
    ),
  },
  {
    question: 'Does LEAKLENS upload my source code?',
    answer: (
      <>
        No. Scans and investigations run on your computer, and the application opens no network connections. The{' '}
        <TextLink href={links.privacyPolicy}>privacy policy</TextLink> describes what is processed and saved.
      </>
    ),
  },
  {
    question: 'Does LEAKLENS verify whether credentials are active?',
    answer:
      'No. It never contacts the service behind a credential, so it cannot tell whether a credential still works or whether someone has used it. When you have rotated one, you record that yourself, and it is shown as stated by you.',
  },
  {
    question: 'Can LEAKLENS investigate Git history?',
    answer: (
      <>
        Yes. It reads the history of your local copy of a repository, including deleted files, branches and tags.
        You need <TextLink href={links.gitForWindows}>Git for Windows</TextLink> for this. Servers, forks and other
        people’s copies are not covered.
      </>
    ),
  },
  {
    question: 'Does deleting a secret from a file remove it from Git history?',
    answer:
      'No. Earlier commits still contain it. Replace the credential first, because that is what makes the old value useless. You can then clean the history with a tool of your choice and investigate again. LEAKLENS never rewrites history itself.',
  },
  {
    question: 'Is LEAKLENS open source?',
    answer: (
      <>
        Yes, under the {site.licence} licence. The complete source code is{' '}
        <TextLink href={links.github}>on GitHub</TextLink>.
      </>
    ),
  },
  {
    question: 'How can I report a security issue?',
    answer: (
      <>
        Open the <TextLink href={links.securityReporting}>Security page on GitHub</TextLink> and select “Report a
        vulnerability”. Please don’t describe it in a public issue, and never include real credentials.
      </>
    ),
  },
  {
    question: 'Can I contribute to the project?',
    answer: (
      <>
        Yes. Bug reports, corrections and ideas are welcome. The{' '}
        <TextLink href={links.contributing}>guide for contributors</TextLink> explains how to set up the project.
      </>
    ),
  },
]

export function FAQSection() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" aria-labelledby="faq-title" className="section border-t border-line">
      <div className="shell grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_2fr]">
        <h2 id="faq-title" className="heading">Questions, answered.</h2>
        <Reveal className="border-t border-line">
          {questions.map(({ question, answer }, index) => {
            const expanded = open === index
            return (
              <div key={question} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    id={`faq-question-${index}`}
                    aria-expanded={expanded}
                    aria-controls={`faq-answer-${index}`}
                    onClick={() => setOpen(expanded ? null : index)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left text-xl leading-snug transition-colors hover:text-accent"
                  >
                    {question}
                    <Plus
                      aria-hidden="true"
                      size={22}
                      className={`shrink-0 text-moss transition-transform duration-200 ${expanded ? 'rotate-45' : ''}`}
                    />
                  </button>
                </h3>
                <m.div
                  id={`faq-answer-${index}`}
                  role="region"
                  aria-labelledby={`faq-question-${index}`}
                  data-faq-panel
                  inert={!expanded}
                  initial={false}
                  animate={{ height: expanded ? 'auto' : 0 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  className="overflow-hidden"
                >
                  <p className="max-w-[42rem] pb-6 text-muted">{answer}</p>
                </m.div>
              </div>
            )
          })}
        </Reveal>
      </div>
    </section>
  )
}
