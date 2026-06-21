# Cinematic Portfolio Template

A high-performance, cinematic personal portfolio built with Next.js 16, GSAP, and Three.js.
It ships with neutral placeholders so you can clone it, drop in your own text, images, and video,
and deploy your own site in minutes. No design work required.

Every piece of personal content lives in one data file, so the whole site can be re-skinned
without touching component code.

![placeholder preview](public/assets/project-placeholder-1.png)

## Features

- Scroll-driven cinematic motion with GSAP and section-by-section snap navigation.
- 3D WebGL backgrounds (particle fields and bokeh) with Three.js.
- Fully data-driven content: one JSON file for your name, bio, experience, projects, and links.
- A single design-token file for your color palette.
- SEO and social-share metadata generated automatically (Open Graph image, manifest, favicons).
- Deploys to Vercel with zero configuration.

## Tech Stack

| Layer      | Technology                                   |
| ---------- | -------------------------------------------- |
| Framework  | Next.js 16 (App Router, React 19)            |
| Animation  | GSAP 3 with ScrollTrigger                    |
| 3D / WebGL | Three.js                                     |
| Styling    | CSS Modules with design tokens               |
| Icons      | react-icons                                  |
| Hosting    | Vercel                                       |

## Quick Start

You need Node.js 20 or newer and Git.

```bash
git clone <this-repo-url> my-portfolio
cd my-portfolio
npm install
npm run dev          # opens http://localhost:3000
```

You will see the site running with placeholder content. Now make it yours.

## Make It Yours

### 1. Your content (text)

Edit **`data/profile.json`**. This one file holds everything personal:

- `name`, `email`, `tagline`, `description`, `roles`
- `location`, `stats`, `skills`
- `experience[]`, `projects[]`, `publications[]`
- `socials[]` (use the labels `GitHub`, `LinkedIn`, `Instagram`, `Medium`, or `YouTube` so the
  matching icon shows up)

Edit **`data/content.json`** for the small bits of static copy (hero pills, footer call to action).

Notes:
- You can add or remove `projects`, `experience`, and `publications` entries freely. The scroll
  navigation adjusts to the number of projects automatically.
- Each project needs an `image` path that points to a file in `public/assets/`.

### 2. Your images and video

Replace these files in **`public/assets/`** (keep the same file names, or update the paths in
`data/profile.json`). The placeholders show the recommended size on screen.

| File                          | Used for                          | Recommended size |
| ----------------------------- | --------------------------------- | ---------------- |
| `about.png`                   | Profile photo (shown as a circle) | 1000 x 1000 (1:1) |
| `project-placeholder-1.png`   | Project 1 image                   | 1672 x 941 (16:9) |
| `project-placeholder-2.png`   | Project 2 image                   | 1672 x 941 (16:9) |
| `work-experience.png`         | Faint Work Experience background  | 1672 x 941 (16:9) |
| `about-me.mp4`                | Intro video                       | 16:9, a few seconds |
| `footer-video.mp4`            | Ambient footer background video   | 16:9, looping       |

`next/image` covers and crops, so small size mismatches are fine.

### 3. Your favicon and app icons

Replace the files in **`public/favicons/`** (favicon.ico, the PNG sizes, and apple-touch-icon).
A free favicon generator that outputs this exact set works well. Update the name and description
in `public/favicons/manifest.webmanifest`.

### 4. Your colors

Open **`app/globals.css`** and edit the CSS custom properties at the top (the design tokens).
Changing `--accent` and the `--hero-*` values re-themes the entire site, including the glows and
3D particle colors.

```css
:root {
  --accent: #c026d3;      /* your brand color */
  --hero-start: #f4d2f0;  --hero-mid: #cf7ad9;  --hero-end: #6d28d9;
}
```

### 5. Your domain and metadata

Set your site URL in **`lib/siteConfig.js`**:

```js
export const SITE_URL = 'https://your-domain.com'
```

Update the `author` field in `package.json` too. The page title, Open Graph image, and social
preview all read from `profile.json` and `siteConfig.js`, so they update automatically.

## Build and Deploy

Test a production build locally:

```bash
npm run build
npm run start        # http://localhost:3000
```

Deploy on Vercel:

1. Push your copy to your own GitHub repository.
2. On vercel.com, choose Add New, then Project, and import the repository.
3. Vercel auto-detects Next.js. Click Deploy. You get a live URL in about a minute.
4. Optional: add a custom domain under Project, then Domains.

Every push to your default branch then redeploys automatically.

## Project Structure

```
app/
  globals.css        # design tokens (your palette)
  layout.js          # metadata and fonts (reads from profile.json)
  page.js            # section order and snap-scroll navigation
  opengraph-image.jsx# auto-generated social share image
components/
  sections/          # Hero, About, Projects, Experience, Publications, Footer
  three/             # WebGL background scenes (client-only)
  ui/                # Navbar and small UI pieces
data/
  profile.json       # all of your personal content  <-- start here
  content.json       # small static copy
public/
  assets/            # your images and videos
  favicons/          # your favicon set
lib/
  siteConfig.js      # your site URL
styles/sections/     # one CSS Module per section
```

## Learn More

See **[HOW-I-BUILT-THIS.md](HOW-I-BUILT-THIS.md)** for a deeper, step-by-step write-up of how the
site is built, including how the placeholder images and footer video were generated with AI tools.

## License

Free to use for your personal portfolio. Replace the placeholder content with your own.
