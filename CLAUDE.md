# Toby Oghre's engineering blog

This is a writing-first site built with Astro 5, TypeScript, Markdown, and plain CSS. Prefer Astro's built-in features and static HTML. Keep the reading column narrow and usable on small screens.

## Architecture

- `src/content.config.ts` defines the Astro Content Layer collection with the native `glob` loader.
- `src/content/blog/` holds Markdown posts. Require `title`, `description`, and `pubDate`. Allow optional `tags` and `draft`, with drafts defaulting to false.
- `src/blog.ts` supplies the published-post query, sorted newest first, and the shared post URL format.
- `src/pages/index.astro` lists published posts after a brief introduction. `src/pages/about.astro` holds experience, projects, skills, and contact links.
- `src/pages/blog/[...slug].astro` builds article pages through `getStaticPaths()` and renders Markdown with Astro and Shiki. Draft routes are available by direct URL during local development.
- `src/pages/rss.xml.ts` builds the RSS feed from the same published-post query as the homepage. Astro config supplies the production URL.
- `src/layouts/BaseLayout.astro` holds the shared navigation and metadata. `src/styles/global.css` styles the site without a CSS framework.

## Publishing

Create or edit a Markdown file directly in `src/content/blog/`. Preview it using `npm run dev`. Use `draft: true` while writing, then set it to `false` when ready to publish. Run `npm run build`, commit the Markdown and its assets, and merge into `main`. Publishing uses Markdown and Git exclusively. See [README.md](README.md) for a complete test post template and preview commands.

## Deployment

Keep the existing Vercel project and `tobyoghre.com` domain. The production build runs `npm run build` and outputs static files to `dist/`.

## Conventions

- Use semantic HTML and Astro components for shared page structure.
- Keep dependencies and CSS small. Render content at build time.
- Keep code, documentation, commits, and UI free of emojis. Checkmarks and crosses are reserved for test or validation status.
