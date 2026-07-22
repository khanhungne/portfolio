# Nguyễn Khánh Hưng — Developer & Model

A dual-identity personal portfolio built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion and Lucide icons.

The visual system deliberately splits into two directions:

- **Developer** — dark, technical, grid-based, electric-blue accents.
- **Model** — light, editorial, image-led, violet accents.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Main cinematic developer/model portfolio homepage |
| `/home-v2` | Permanent redirect to `/` |
| `/developer` | Developer portfolio |
| `/developer/projects/[slug]` | Typed project case studies |
| `/model` | Model portfolio, filterable gallery and booking |

## Install and run

Requirements:

- Node.js 22.16.0 (pinned in `.node-version`)
- npm

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality checks and production build

```bash
npm run lint
npm run type-check
npm run build
npm run build:pages
```

`npm run build:pages` runs ESLint and then creates the static site in `out/`.

## Content structure

All personal content is stored in typed data files, separate from presentation components:

- `data/personal.ts` — name, contact, roles, CV and site configuration.
- `data/developer.ts` — developer copy and grouped skills.
- `data/projects.ts` — project case studies, stacks, private-project state.
- `data/experience.ts` — work, education and certificate timeline.
- `data/model.ts` — gallery, categories, collaboration interests and model stats.
- `data/navigation.ts` — section navigation.
- `data/social.ts` — social links.

## Replace images

Image assets live under:

```text
public/images/
├── developer/
├── home/
├── model/
└── projects/
```

To replace an image:

1. Add the new optimized image to the relevant directory.
2. Keep a meaningful filename.
3. Update its `src`, `width`, `height`, `alt` and optional `position` in `data/model.ts` for gallery images.
4. For hero images, update the relevant `next/image` source in `DeveloperHero.tsx`, `ModelHero.tsx` or `CinematicHero.tsx`.
5. Check both desktop and mobile crops. Use `object-position` to keep the face in frame.

The included visual assets were generated specifically for this portfolio from the supplied creative reference. Replace them with approved photography before publishing if desired.

## Update model stats

Edit `modelStats` in `data/model.ts`:

```ts
export const modelStats = [
  { label: "Height", value: "Update soon" },
  // ...
];
```

Unconfirmed measurements intentionally remain `Update soon`.

## Add a model gallery image

1. Add the image under `public/images/model/`.
2. Add a typed item to `galleryImages` in `data/model.ts`.
3. Use one of the existing categories: `Editorial`, `Lifestyle`, `Commercial`, `Portrait`, or `Digitals`.
4. Provide accurate dimensions and descriptive alt text.
5. Optionally add layout/aspect classes for the new image ID in `PortfolioGallery.tsx`.

## Add a project

Add a new `Project` object to `projects` in `data/projects.ts`. The project grid, case-study route, metadata, static params, sitemap and next-project navigation will update automatically.

Do not add a GitHub or live link unless it is real and public. Use `private: true` and a confidentiality note for protected work.

## Update experience

Edit the `experience` array in `data/experience.ts`. Entries support `work`, `education` and `certificate` types.

## CV

The downloadable CV is:

```text
public/documents/NguyenKhanhHung_BackendDeveloper_NET.pdf
```

If the filename changes, update `cvPath` in `data/personal.ts`.

## Environment

Copy `.env.example` to `.env.local` and set the public production URL:

```bash
NEXT_PUBLIC_SITE_URL=https://hungnguyen.pages.dev
```

This value is used for canonical URLs, JSON-LD, `robots.txt` and `sitemap.xml`.

## Deploy to Cloudflare Pages

1. Push the repository to GitHub or GitLab.
2. In Cloudflare, create a **Pages** project and connect the repository.
3. Select the **Next.js (Static HTML Export)** framework preset.
4. Set the production branch to `main`.
5. Set the build command to `npm run build:pages`.
6. Set the build output directory to `out`.
7. Leave the root directory empty because the application is at the repository root.
8. Add `NEXT_PUBLIC_SITE_URL` with the final public URL, including `https://` and no trailing slash.
9. Deploy. If the final domain changes, update `NEXT_PUBLIC_SITE_URL` and redeploy so canonical metadata remains correct.

## Accessibility and motion

- Skip-to-content link.
- Keyboard-operable navigation, filters and lightbox.
- Escape/arrow-key lightbox controls plus mobile swipe.
- Visible focus states and semantic landmarks.
- Descriptive image alternatives.
- `prefers-reduced-motion` support.

## Language and appearance

- Use the sun/moon control to switch the entire site between light and dark themes.
- The selected theme is saved in the browser and restored on the next visit.
