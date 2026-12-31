# leaklens-website

Official landing page for [LEAKLENS](https://github.com/ScriptSynapse/leaklens), a free, open-source, local-first credential exposure forensics application that helps developers discover exposed secrets, investigate Git history, assess potential impact, and track remediation.

Built with React, TypeScript, Vite, Tailwind CSS, Framer Motion and Lucide.

## Run it locally

You need [Node.js](https://nodejs.org) 22.12 or later.

```sh
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run typecheck` | Checks the types |
| `npm run build` | Checks the types, builds `dist` and prerenders the page into `dist/index.html` |
| `npm run preview` | Serves the finished build |

## Change content

Every URL and product fact is in [`src/config/site.ts`](src/config/site.ts). The page, the metadata, `robots.txt` and `sitemap.xml` all read from there, so change nothing anywhere else.

After a new version appears in the Microsoft Store:

1. Change `storeVersion`.
2. In [`DeveloperSection.tsx`](src/components/DeveloperSection.tsx), move features that are now released from `planned` to `available`.
3. If the application looks different, replace the screenshots in `src/assets/screens`. They are cropped from `docs/store` and `docs/screenshots` of the application's repository.

## Structure

```
index.html              HTML shell. The metadata is filled in by the build
vite.config.ts          Build, metadata, robots.txt and sitemap.xml
vercel.json             Build settings and security headers for Vercel
scripts/prerender.mjs   Puts the rendered page into dist/index.html
public/                 Favicons and the social sharing image
src/
  config/site.ts        URLs and product facts
  components/           One file for each section, and shared parts in ui.tsx
  assets/screens/       Screenshots of the application
  styles/index.css      Colours, typefaces and base styles
```

## Deploy to Vercel

1. Import this repository in Vercel. `vercel.json` contains the settings, and no environment variables are needed.
2. Deploy, and connect a domain if you have one.
3. Set `websiteUrl` in `src/config/site.ts` to the final address, for example `https://example.com`, and deploy again.

**`websiteUrl` is still a placeholder.** Until it is set, the build shows a warning, the page has no canonical URL, the social sharing image has no absolute address and may not appear in link previews, and `sitemap.xml` contains an example address.

## License

[MIT](LICENSE)
