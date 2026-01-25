# Personal Website - Claude Code Documentation

## Project Overview
Personal portfolio website with integrated blog system, inspired by lay.codes philosophy.

## Core Philosophy
- **Portfolio-first**: Main focus on showcasing experience, projects, and accomplishments
- **Git-based content**: Blog posts are `.md` files in GitHub (version controlled, portable)
- **Custom CMS**: UI actions (Publish, Update, Delete) programmatically create Git commits
- **Own your content**: Never depend on external blogging platforms
- **Simple & maintainable**: Easy to understand, minimal JavaScript

## Tech Stack
- **Astro**: Static site generator with minimal JavaScript
- **Markdown**: Blog posts as `.md` files in `src/content/blog/`
- **React**: Only for CMS admin UI component
- **CSS**: Clean, minimal styling inspired by lay.codes
- **Git**: Version control and blog content management

## Project Structure
```
personal-website/
├── CLAUDE.md                    # This file
├── astro.config.mjs            # Astro configuration
├── src/
│   ├── pages/
│   │   ├── index.astro         # Homepage (about, experience, projects)
│   │   ├── blog/
│   │   │   ├── index.astro     # Blog listing page
│   │   │   └── [slug].astro    # Individual blog post
│   │   └── admin/
│   │       └── index.astro     # CMS admin panel
│   ├── content/
│   │   ├── config.ts           # Content collections configuration
│   │   └── blog/               # Blog posts (.md files)
│   ├── components/
│   │   ├── Header.astro        # Site header/navigation
│   │   ├── Footer.astro        # Site footer
│   │   └── BlogCMS.tsx         # React component for CMS admin
│   ├── layouts/
│   │   └── BaseLayout.astro    # Main layout wrapper
│   └── styles/
│       └── global.css          # Global styles
└── public/                     # Static assets (images, favicon, etc.)
```

## Design Principles
- **Minimal & clean**: Focus on content, not decoration
- **Fast loading**: Static generation, minimal JavaScript
- **Responsive**: Mobile-first design
- **Accessible**: Semantic HTML, proper headings
- **SEO-friendly**: Meta tags, structured data

## Development Guidelines

### Code Style
- Use Astro components (`.astro`) for static content
- Use React (`.tsx`) only when interactivity is needed (CMS admin)
- Keep components small and focused
- Use semantic HTML5 elements
- Follow mobile-first CSS approach

### Emoji Usage Policy
- **DO NOT use emojis** in code, documentation, commits, or UI
- **Only acceptable use**: Status indicators in test results or validation
  - ✓ (checkmark) for passing tests or successful operations
  - ✗ (red x) for failing tests or failed operations
- Keep all text professional and emoji-free

### Blog Posts
- Location: `src/content/blog/*.md`
- Frontmatter required:
  ```yaml
  ---
  title: "Post Title"
  description: "Brief description"
  pubDate: 2026-01-25
  author: "Your Name"
  tags: ["tag1", "tag2"]
  ---
  ```
- Content below frontmatter in Markdown

### Git Workflow
- Blog CMS creates commits programmatically
- Commit messages: `blog: add [title]`, `blog: update [title]`, `blog: delete [title]`
- All changes version controlled

## Deployment
- Host: Vercel / Netlify / Cloudflare Pages (all free)
- Build command: `npm run build`
- Output directory: `dist/`
- Automatic deploys on push to main branch

## Future Enhancements
- Tags/categories for blog posts
- Search functionality
- RSS feed for blog
- Comments system (optional)
- Analytics (privacy-focused)
- Dark mode toggle

## Notes for Claude Code
- Prioritize simplicity and maintainability
- Use Astro's built-in features when possible
- Keep CMS UI simple but functional
- Test Git operations carefully
- Follow the philosophy: own your content, stay platform-independent
