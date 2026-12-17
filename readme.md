# Sarthak Jogdand’s portfolio

Personal site built with Next.js App Router, React, TypeScript, Tailwind CSS and Motion. Posts live in Git as MDX. Allo Friendly and IBM Plex Mono are served locally.

## Push v2 to GitHub

### First push from this Windows checkout

The redesign already has its own local branch and commits. Open PowerShell and check the folder, branch and destination.

```powershell
Set-Location "$HOME\Downloads\omii-site\v2"
git status -sb
git remote get-url --push origin
```

The first line of the status should say `## v2`. The remote should point to [31omii/omii.dev](https://github.com/31omii/omii.dev). If the folder or branch differs, check that you opened the `v2` checkout before continuing.

When you are ready to publish, run this once.

```powershell
git push -u origin v2
```

This creates the remote `v2` branch and sets it as the upstream for your local branch. It sends the existing commits, including this README and `.gitignore`. It leaves `main` unchanged. You can skip `git init`, branch creation and staging the whole folder.

Run `git status -sb` again. Expect `## v2...origin/v2`. Open [v2 on GitHub](https://github.com/31omii/omii.dev/tree/v2) to check the files. For a Vercel preview, keep `main` as the production branch and look for the `v2` deployment under **Deployments** in the connected Vercel project.

### Future changes

Use the same folder. For example, after editing your profile, review and commit that file, then push to the upstream branch.

```powershell
git status -sb
git diff -- data/profile.ts
git add -- data/profile.ts
git diff --cached
git commit -m "Update profile details"
git push
```

Replace the example path and message with the files and changes you made. If Git rejects a push because the remote has new commits, run `git fetch origin` and inspect `git log --oneline --left-right HEAD...origin/v2` before reconciling the branches. Avoid force-pushing.

### What belongs in Git

Commit the source, MDX posts, optimized WebPs, `package.json`, `pnpm-lock.yaml`, `.env.example` with blank credentials, and documentation. [The ignore rules](.gitignore) keep dependencies, build outputs, private settings, local feedback, screenshots and original scans out of new commits.

- `git status --short --ignored` marks ignored files with `!!`.
- `git check-ignore -v .env.local` shows which rule excludes a path.
- `git ls-files -ci --exclude-standard` lists any already-tracked files matching ignore rules. An empty result is expected. Adding rules alone cannot remove files from earlier commits.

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
| `components/navigation.tsx`, `components/social.tsx` | Main links, theme control and social icons |
| `components/home.tsx` | Interactive descriptions on hover, focus and tap |
| `components/botanical.tsx` | Monochrome cherry blossom branch. Each entry in `arrangements` places three sprays by x, y, scale and tilt. Edit `clusters` to change the individual flowers. |
| `app/sketches/page.tsx`, `components/gallery.tsx`, `app/gallery.css` | Collection previews, vertical gallery, blurred fullscreen viewer and arrow keys |
| `lib/site.ts`, `app/sitemap.ts`, `app/robots.ts` | Metadata, site links and crawling |
| `app/api/feedback/route.ts` | Feedback validation, rate limiting and delivery |

The header and content share a centered, left-aligned column. Adjust `--column` (640px), `--gutter` (side padding), `--top` and `--gap` (space below the navigation) in `app/layout.css`. The drawing sits in the lower-right margin. On smaller screens it sits below the text and hides in the scrollable gallery. The P.S. comes from `profile.footer` and stays visible while work descriptions change.

The homepage draws a new arrangement on reload or tab return. Navigation keeps the current arrangement in place. Visiting an inner page directly shows the finished artwork.

Dark mode uses blue accents and light mode uses orange. Edit `--color-pen` for interactive text and `--selection` for selected text in `app/globals.css`. The underline on the homepage follows the active description.

Home, Projects, Blogs and Sketches are ordinary links. The homepage displays `profile.name` below the navigation. Tab through the links and press Enter to follow one. The sketch viewer still supports arrow keys and Escape.

The first visit follows the device theme. The sun or moon button saves a preference in local storage. Enable reduced motion in your device settings to disable the flower animation and transitions.

Allo is the primary typeface. The `--font-mono` stack in `app/globals.css` requests SF Mono for dates, project numbers, work metadata and code. Devices without SF Mono use the system monospace face or bundled IBM Plex Mono. No Apple font files are distributed.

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
