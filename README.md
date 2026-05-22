# COHHIO YHSI Grant Report

This is an Astro front-end project for the COHHIO YHSI Grant Report. Astro is a good fit here because most of the site is content and layout, with small interactive pieces added only where needed.

## Project Structure

Astro uses file-based routing: every `.astro` file in `src/pages/` automatically becomes a page URL.

```text
/
+-- public/
+-- src/
|   +-- components/
|   +-- layouts/
|   +-- pages/
|   +-- styles/
+-- package.json
```

`src/pages/`
Pages and routes. For example, `src/pages/index.astro` renders `/`, while `src/pages/system-maps.astro` renders `/system-maps`.

`src/layouts/`
Page shells. `MainLayout.astro` owns the document structure, shared header/footer, global CSS, and metadata defaults.

`src/components/`
Reusable UI pieces. Layout components handle page structure, navigation components handle tabs/dropdowns, and UI components like `Button`, `Card`, and `MetricCard` keep repeated markup consistent.

`src/styles/`
Global styling. `global.css` imports Tailwind, fonts, design tokens, and typography defaults. `tokens.css` is where shared colors, spacing, fonts, and other design values should live.

`public/`
Static assets that should be copied directly into the built site, such as favicons.

## Astro Concepts Used Here

Most `.astro` files have two parts:

```astro
---
// Component script/frontmatter: imports, props, and data setup.
---

<!-- Component template: the HTML that Astro renders. -->
```

`Astro.props` is how a component receives values from its parent. For example, `Section.astro` accepts `title`, `eyebrow`, and `description`.

`<slot />` marks where child content should be inserted. For example, `MainLayout.astro` wraps every page and renders the page content inside its `<slot />`.

`class:list` is an Astro helper for conditional classes. It is useful when a class should change based on state, such as active navigation tabs or missing metric data.

## Commands

Run these from the project root:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## Notes For Future Development

The placeholder pages currently share simple starter content. As those pages become real, try to keep repeated structure in components instead of copying large chunks of markup between pages.

The empty component files are intentional placeholders. They mark planned areas of the app, but they should stay small until there is a real need for them.

When adding comments, prefer explaining the reason behind a decision over restating what a line already says. Good comments answer "why is this here?" or "what should I be careful about later?"
