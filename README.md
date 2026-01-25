# Personal Website

A portfolio website with integrated blog system built with Astro.

## Philosophy

- Portfolio-first: Showcase experience, projects, and accomplishments
- Git-based blog: Blog posts as `.md` files, version controlled
- Custom CMS: Manage blog posts through UI that creates Git commits
- Own your content: No external platforms

## Project Structure

```text
/
├── public/          # Static assets
├── src/
│   ├── pages/       # Routes (index, blog, admin)
│   ├── content/     # Blog posts as .md files
│   ├── components/  # Reusable components
│   ├── layouts/     # Page layouts
│   └── styles/      # Global styles
└── CLAUDE.md        # Development guidelines
```

## Commands

All commands are run from the root of the project:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## Tech Stack

- Astro - Static site generator
- React - For CMS admin UI
- TypeScript - Type safety
- Markdown - Blog posts

## Documentation

See `CLAUDE.md` for detailed development guidelines and project conventions.
