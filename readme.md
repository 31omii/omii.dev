# Sarthak Jogdand’s portfolio

Personal site built with Next.js App Router, React, TypeScript, Tailwind CSS and Motion. Posts live in Git as MDX. Allo Friendly and IBM Plex Mono are served locally.

## Run locally

Use Node 26 and pnpm 11.25.0. The lockfile keeps installations reproducible.

```powershell
pnpm install --frozen-lockfile
pnpm dev
```

Open the address printed by Next.js. Stop the server with Ctrl+C before switching branches. Use `git status -sb` to check your changes, then `git switch main` for the original or `git switch v2` for the new layout. Run the install command again when switching because the font dependencies differ.

## Edit the site

| File | What to edit |
| --- | --- |
| `data/profile.ts` | Name, intro, work and education notes, contact links and footer |
| `data/projects.ts` | Project summaries, details, links and display order |
| `data/sketches.ts` | Drawing collections and ordered descriptions |
| `app/layout.tsx`, `app/layout.css` | Fonts, first-paint theme, responsive layout and navigation |
| `app/globals.css` | Theme colors, article styling and motion preferences |
| `components/navigation.tsx`, `components/social.tsx` | Navigation shortcuts, theme control and social icons |
| `components/home.tsx` | Interactive descriptions on hover, focus and tap |
| `components/botanical.tsx` | Five line drawings. Each flower uses an x coordinate, y coordinate and radius. |
| `components/butterflies.tsx` | Butterfly motion and perches |
| `components/page-art.tsx`, `app/page-art.css` | Animated blocks on Projects, a paper plane on Blogs and a rosette on Sketches |
| `app/sketches/page.tsx`, `components/gallery.tsx`, `app/gallery.css` | Collection previews, vertical gallery, blurred fullscreen viewer and arrow keys |
| `lib/site.ts`, `app/sitemap.ts`, `app/robots.ts` | Metadata, site links and crawling |
| `app/api/feedback/route.ts` | Feedback validation, rate limiting and delivery |

The first visit follows the device theme. The sun or moon button saves a preference in local storage. Reloading or returning to the tab advances the flower arrangement using session storage. Enable reduced motion in your device settings for static artwork.

## Add content

**Blogs** (`/blog`). Copy `content/posts/one-more-file.mdx` to a new lowercase, hyphenated filename. Set the title, description, date, optional updatedAt and published flag. Use YYYY-MM-DD for dates. Only trusted files with `published: true` become routes. The filename determines the URL. `lib/posts.ts` reads frontmatter and `app/blog/[slug]/page.tsx` renders the article. Shared MDX components live in `mdx-components.tsx`.

**Sketches.** The first four drawings in each collection supply its previews. Keep originals outside Git or in the ignored `originals/` folder. For example, run `pnpm art doodles "originals/new-drawing.jpg"` to create the next compressed WebP. Add its description to the matching collection in `data/sketches.ts` before importing another drawing. Run `pnpm art` to check that every file is listed once. Commit the WebP and metadata together.

## Check and deploy

```powershell
pnpm lint
pnpm typecheck
pnpm build
pnpm start
```

With the production server running, open another terminal in the project and run `pnpm verify`. It defaults to Edge and port 3000. Set `$env:TEST_URL` to a different local URL if needed. Screenshots go to the ignored `screenshots/` directory.

See `.env.example` for optional settings. Keep credentials in `.env.local` or the Vercel project settings. Use an HTTPS feedback webhook in production. The local inbox is for testing only.

With the GitHub integration enabled, keep Vercel’s production branch on `main` to preview changes pushed to `v2` separately. A local commit alone does not deploy the site.

## Credits

The writing and navigation take cues from [Nihal’s portfolio](https://n1hal.site/). The typography and floral layout draw on [Ronish’s site](https://github.com/ronishrohan/ronish.dev). The flower drawing is original SVG. [Allo](https://github.com/joshpuckett/allo) and [IBM Plex](https://github.com/IBM/plex) are distributed under the SIL Open Font License.
