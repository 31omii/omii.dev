# Sarthak Jogdand’s portfolio

Personal site built with Next.js App Router, React, TypeScript, Tailwind CSS and Motion. Posts live in Git as MDX. Allo Friendly and IBM Plex Mono are served locally.

## Run locally

Use Node 26 and pnpm 11.25.0. The lockfile keeps installations reproducible.

```powershell
pnpm install --frozen-lockfile
pnpm dev
```

Open the address printed by Next.js. On this machine, run commands in `Downloads\omii-site\v2` for the redesign or `Downloads\omii-site\v1` for the original. Both are independent Git checkouts. Run `git status -sb` first to confirm `v2` or `main`. If one server is already running, use `pnpm dev --port 3001` in the other folder. Each folder has its own dependencies, cache and local settings.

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
| `components/botanical.tsx` | Five lavender studies made of SVG strokes. Each entry in `sprays` sets a stem’s x and y position, scale and lean. |
| `components/butterflies.tsx` | Butterfly motion and perches |
| `app/sketches/page.tsx`, `components/gallery.tsx`, `app/gallery.css` | Collection previews, vertical gallery, blurred fullscreen viewer and arrow keys |
| `lib/site.ts`, `app/sitemap.ts`, `app/robots.ts` | Metadata, site links and crawling |
| `app/api/feedback/route.ts` | Feedback validation, rate limiting and delivery |

The homepage has a wide layout with the introduction on the left. The inner pages share a reading column. Edit `app/layout.css` to adjust the column, homepage spacing and position of the artwork. A fresh arrangement draws itself on the homepage when you reload or return to the tab. The three section lists share a smaller, static drawing. The gallery and long-form pages stay clear. The smaller P.S. comes from `profile.footer` and stays visible while the work descriptions change.

The homepage draws a new arrangement on reload or tab return. Navigation keeps the current arrangement in place. Visiting an inner page directly shows the finished artwork.

Dark mode uses blue accents and light mode uses orange. Edit `--color-pen` for interactive text, `--wing-*` for the butterflies and `--selection` for selected text in `app/globals.css`. The underline on the homepage follows the active description.

The name becomes a Home link on other pages. Hover or focus a navigation link to see its shortcut. Use H for Home, P for Projects, B for Blogs, S for Sketches and T to toggle the theme. These shortcuts pause while typing or viewing a drawing. The moon switches to dark mode and the sun switches to light mode.

The first visit follows the device theme. The sun or moon button saves a preference in local storage. Enable reduced motion in your device settings to disable the flying butterflies and motion effects.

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

The writing and navigation take cues from [Nihal’s portfolio](https://n1hal.site/). The typography and botanical line work draw on [Ronish’s site](https://github.com/ronishrohan/ronish.dev). The SVG paths are generated locally. [Allo](https://github.com/joshpuckett/allo) and [IBM Plex](https://github.com/IBM/plex) are distributed under the SIL Open Font License.
