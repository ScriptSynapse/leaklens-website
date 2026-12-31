/**
 * The single source for every URL and product fact on the site.
 * Components, the HTML head, robots.txt and sitemap.xml all read from here.
 */

const repository = 'https://github.com/ScriptSynapse/leaklens'

/**
 * PLACEHOLDER. Set this to the production origin once a domain is configured,
 * for example 'https://leaklens.example' (no trailing slash).
 * While it is null, the canonical link, og:url and the Sitemap line in
 * robots.txt are left out, and sitemap.xml uses `placeholderOrigin`.
 */
const websiteUrl: string | null = null

export const site = {
  name: 'LEAKLENS',
  title: 'LEAKLENS | Credential Exposure Forensics',
  description:
    'Discover exposed credentials, investigate Git history and track remediation with LEAKLENS, a free, open-source, local-first Windows desktop application.',
  tagline: "Don't just find leaked secrets. Investigate their exposure.",
  brandStatement: 'Your code. Your secrets. Your control.',
  websiteUrl,
  placeholderOrigin: 'https://website-url-not-configured.example',
  copyrightHolder: 'Paulson Alex Fernandes',
  copyrightYear: 2026,
  licence: 'MIT',
  /** Version currently offered by the Microsoft Store. Update after each Store release. */
  storeVersion: '2.1.1',
  operatingSystem: 'Windows 11',
} as const

export const links = {
  store: 'https://apps.microsoft.com/detail/9NFW62029HNP?hl=en-us&gl=IN&ocid=pdpshare',
  github: repository,
  documentation: `${repository}/blob/main/docs/USER_GUIDE.md`,
  privacyPolicy: `${repository}/blob/main/PRIVACY.md`,
  securityReporting: `${repository}/security`,
  licence: `${repository}/blob/main/LICENSE`,
  contributing: `${repository}/blob/main/CONTRIBUTING.md`,
  issues: `${repository}/issues`,
  newIssue: `${repository}/issues/new`,
  source: `${repository}/tree/main/src/main/java/com/leaklens`,
  gitForWindows: 'https://git-scm.com/downloads',
} as const

export const navigation = [
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Privacy', href: '#privacy' },
  { label: 'Open Source', href: '#open-source' },
  { label: 'FAQ', href: '#faq' },
] as const
