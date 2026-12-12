# talisrae.li

The source of my personal portfolio website, live at **[talisrae.li](https://talisrae.li)**.

It's a static site built with Astro, styled like a desktop app: a menu bar with keyboard shortcuts, a light and a dark theme, and a page for each of my projects.

## Features

- **Desktop-style menu bar.** View, Share, Connect and Help menus, opened with `Alt` + the underlined letter, plus a Keyboard Shortcuts window that lists them all.
- **Light and dark themes**, switched from the View menu.
- **Project pages from Markdown.** Each project is one MDX file, checked against a typed schema at build time.
- **Downloadable resume** at [`/tal-israeli-resume.pdf`](https://talisrae.li/tal-israeli-resume.pdf).
- **Privacy first.** Analytics (Google Analytics, Google Tag Manager, Microsoft Clarity) load only after the visitor agrees, and each one is off when its ID isn't set. Terms of Service, Privacy Policy and Manage Cookies pages are built in.
- **Accessibility.** Fixed Lighthouse errors, reduced motion respected, and an optional Negishot accessibility widget.
- **Social previews** with a cover image for links shared on LinkedIn, X, WhatsApp and Facebook.

## Tech stack

| Area      | Tools                                                     |
| --------- | --------------------------------------------------------- |
| Framework | [Astro](https://astro.build), MDX, TypeScript             |
| Styling   | Sass, Shiki code themes (Visual Studio light and dark)    |
| Images    | sharp                                                     |
| Quality   | ESLint, Prettier, Husky and lint-staged pre-commit checks |
| Hosting   | Azure Static Web Apps, deployed by GitHub Actions         |

## Project structure

```text
src/
├── components/        Reusable components (figures, project details, cookie consent)
├── content/projects/  One MDX file per project
├── layouts/           Page layout, header menu bar, tabs and footer
├── pages/             Home, projects, education, contact and legal pages
└── content.config.ts  The project schema
public/                Favicon, cover image, resume and Azure config
```

## Running it locally

You need Node.js 22.12 or newer and [pnpm](https://pnpm.io).

```sh
pnpm install
pnpm dev
```

The site runs at `http://localhost:4321`.

To turn on analytics or the accessibility widget locally, copy `.env.example` to `.env` and fill in the IDs. Leave a value empty to keep that provider off.

| Command                             | What it does                             |
| ----------------------------------- | ---------------------------------------- |
| `pnpm dev`                          | Starts the dev server                    |
| `pnpm build`                        | Builds the site to `dist/`               |
| `pnpm preview`                      | Serves the built site                    |
| `pnpm lint` / `pnpm lint:fix`       | Checks or fixes the code with ESLint     |
| `pnpm format` / `pnpm format:check` | Formats or checks the code with Prettier |

## Adding a project

Add an `.mdx` file to `src/content/projects/`. Its front matter needs:

```yaml
---
title: My Project
description: One sentence for search engines.
summary: One or two sentences for the project list.
period: 2025–2026
order: 5 # position in the list, lowest first
technologies: [C#, .NET]
intro: The paragraph shown next to the cover image.
cover: ../../assets/projects/my-project/cover.png
coverAlt: What the cover image shows
details:
  - area: Backend
    details: What I built there.
sourceCode: https://github.com/talisraeli/my-project # optional
liveWebsite: https://example.com # optional
---
```

The build fails with a clear message if a field is missing or has the wrong type.

## Deployment

Every push to `master` builds the site and deploys it to Azure Static Web Apps. Each pull request gets its own preview site, which is removed when the pull request closes.
