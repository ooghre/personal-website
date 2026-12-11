# Toby Oghre's engineering blog

A static Astro 5 and TypeScript site. The homepage lists articles newest first, and the About page holds professional experience and projects.

## Run locally

```sh
npm ci
npm run dev
```

Open [http://localhost:4321](http://localhost:4321). Run `npm run build` to generate `dist/` and `npm run preview` to serve that production build locally.

## Write a test post

1. Create `src/content/blog/my-first-test-post.md`. The lowercase, hyphenated filename gives the post the URL `/blog/my-first-test-post/`.
2. Paste the following and replace the title, description, date, and body with your own. Use a date in `YYYY-MM-DD` format.

   ```markdown
   ---
   title: "My first test post"
   description: "A short note about something I learned while building software."
   pubDate: 2026-12-11
   tags: ["engineering"]
   draft: true
   ---

   Write your opening paragraph here.

   ## What I learned

   Add your notes here. Use backticks for inline code and fenced blocks
   with a language like `ts` for syntax highlighting.
   ```

3. With `npm run dev` running, open [http://localhost:4321/blog/my-first-test-post/](http://localhost:4321/blog/my-first-test-post/) to preview your draft. If the dev server was already running before you created the first post, restart it. Drafts are excluded from the homepage, RSS, and production build. Keep private posts local because Git commits can expose the Markdown source.
`title`, `description`, and `pubDate` are required. `tags` is optional and `draft` defaults to `false`. The publication date sets the order and display date. Visibility is controlled by `draft`.

Use standard Markdown for headings, links, lists, and images. Keep the first body heading at level two, since the page renders the title as a level-one heading. For an image at `public/images/example.png`, write `![Describe the image](/images/example.png)`.

## Publish a post

1. Set `pubDate` to the publication date and change `draft: true` to `draft: false` (or remove the `draft` line).
2. Run `npm run build` and then `npm run preview`. Check that your post opens from the homepage and appears in `/rss.xml`.
3. Commit the Markdown file and any images it uses, then push your branch.

   ```sh
   git switch -c blog/my-first-test-post
   git add src/content/blog/my-first-test-post.md
   git commit -m "blog: add my first test post"
   git push -u origin blog/my-first-test-post
   ```

   Substitute your post's filename and branch name. If you already created a branch for the post, skip the first command and push that branch. Add any new images to the same commit.
4. Open a pull request into `main` and merge it. Vercel builds and deploys the post, updated homepage, and RSS feed. Once the deployment finishes, open the post on `tobyoghre.com`.

## Deployment

Vercel builds the site with `npm run build` and serves the static files in `dist/` at [tobyoghre.com](https://tobyoghre.com). Astro uses that domain for absolute links in `/rss.xml`. The `/blog/` route redirects to the homepage.

### Web Analytics

In the Vercel project dashboard, open **Analytics** and click **Enable**, then deploy through the usual Git workflow. After visiting the deployed site, check **Analytics** for page views and referrers. The shared Astro layout loads the tracker. [Vercel setup guide](https://vercel.com/docs/analytics/quickstart)

See [CLAUDE.md](CLAUDE.md) for implementation conventions.
