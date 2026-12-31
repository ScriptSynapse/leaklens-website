// Puts the rendered page into dist/index.html, so that the content is there before
// JavaScript runs. The browser build then takes over the same markup.
import { readFile, rm, writeFile } from 'node:fs/promises'

const page = new URL('../dist/index.html', import.meta.url)
// In node_modules, because the development server watches other folders and would lock this one.
const serverBuild = new URL('../node_modules/.prerender/', import.meta.url)
const placeholder = '<!--app-html-->'

const { render } = await import(new URL('entry-server.js', serverBuild).href)
const template = await readFile(page, 'utf8')
if (!template.includes(placeholder)) throw new Error(`${placeholder} is missing in dist/index.html`)

const markup = render()
await writeFile(page, template.replace(placeholder, () => markup))
// Windows can keep a file locked for a moment, for example while it is checked for viruses.
await rm(serverBuild, { recursive: true, force: true, maxRetries: 10, retryDelay: 100 })
console.log(`Prerendered dist/index.html (${Math.round(markup.length / 1024)} kB of markup)`)
