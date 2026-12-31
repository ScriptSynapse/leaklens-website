// Puts the rendered page into dist/index.html, so that the content is there before
// JavaScript runs. The browser build then takes over the same markup.
import { readFile, rm, writeFile } from 'node:fs/promises'

const page = new URL('../dist/index.html', import.meta.url)
const serverBuild = new URL('../dist-ssr/', import.meta.url)
const placeholder = '<!--app-html-->'

const { render } = await import(new URL('entry-server.js', serverBuild).href)
const template = await readFile(page, 'utf8')
if (!template.includes(placeholder)) throw new Error(`${placeholder} is missing in dist/index.html`)

const markup = render()
await writeFile(page, template.replace(placeholder, () => markup))
await rm(serverBuild, { recursive: true })
console.log(`Prerendered dist/index.html (${Math.round(markup.length / 1024)} kB of markup)`)
