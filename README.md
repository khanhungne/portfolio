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

- Node.js 20.9 or newer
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
npm start
```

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
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

This value is used for canonical URLs, JSON-LD, `robots.txt` and `sitemap.xml`.

## Deploy to Vercel

1. Push the repository to a Git provider.
2. Import it in Vercel.
3. Keep the detected framework as **Next.js**.
4. Add `NEXT_PUBLIC_SITE_URL` with the final production domain.
5. Deploy.
6. After the first deployment, update the environment variable if Vercel assigned a different final domain, then redeploy so canonical metadata is correct.

## Accessibility and motion

- Skip-to-content link.
- Keyboard-operable navigation, filters and lightbox.
- Escape/arrow-key lightbox controls plus mobile swipe.
- Visible focus states and semantic landmarks.
- Descriptive image alternatives.
- `prefers-reduced-motion` support.

## Language and appearance

- Use the `VI / EN` control to switch visible interface content between Vietnamese and English.
- Use the sun/moon control to switch the entire site between light and dark themes.
- Both preferences are saved in the browser and restored on the next visit.
