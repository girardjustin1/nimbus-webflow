<p>
  <img src="logos/Nimbus-blue.svg" alt="Nimbus" height="40" />
</p>

# Nimbus Blog Design

One design system for the Nimbus blog on [adsbynimbus.com](https://www.adsbynimbus.com):
the blog directory, case studies and news, designed as one system and then turned into
pieces an author can paste straight into Webflow.

### [Open the live Storybook →](https://girardjustin1.github.io/nimbus-webflow/)

Sister system: [Nimbus Design System](https://girardjustin1.github.io/nimbus-v1/),
the design system for the Nimbus publisher dashboard.

<p>
  <a href="https://girardjustin1.github.io/nimbus-webflow/">
    <img src="src/start-here/art/mockup-blog-device-set.jpg" alt="The Nimbus blog directory on a laptop, with the Tumblr case study and the directory on two phones" />
  </a>
</p>

---

## 📖 The case, briefly

**The problem.** The Nimbus blog lives in Webflow, where an article body is one Rich
Text field. Plain articles are easy there. A metric, a chart or a pull quote is not.
The blog also needed one look across its directory, case studies and news.

**What was explored.** Eleven article layouts and ten directory layouts, each showing
the same four real Nimbus articles, so the designs can be compared like for like.

**What was chosen.** Three pages, adapted for a CMS blog: the blog directory, a case
study and a news article. No author bylines, dates as month and year, and one set of
four categories (Case Study, News, Announcement, Product).

**How it ships.** The richer article blocks (callouts, metrics, tables, charts) were
rebuilt as HTML embeds. An author edits one in a playground, copies the HTML and pastes
it into a Webflow Rich Text “Custom Code” block. One stylesheet and one charts script
are installed in Webflow once. Every class is namespaced under `.blog-*`, so none of it
touches the marketing site’s own styles.

| | |
| --- | --- |
| **3** Webflow-ready pages | blog directory, case study and news article |
| **11** article layouts | plus **10** directory layouts, all on the same real content |
| **19** paste-in embeds | in four groups, each with a live playground |
| **44** components | every article block with its variants, and the parts pages are built from |
| **7** foundations | color, typography, icons, shape, elevation, logos and imagery |
| **106** photos | self-hosted, in 19 ad-tech collections, each with photographer credit |

## 🧭 Start here

New to it? This path takes about ten minutes, from the whole to the detail.

1. **[Overview](https://girardjustin1.github.io/nimbus-webflow/?path=/docs/start-here-overview--docs)**: the case study in one page,
   with the finished pages on desktop and mobile.
2. **[A finished page](https://girardjustin1.github.io/nimbus-webflow/?path=/story/blog-pages-case-studies--tumblr-case-study)**: the
   Tumblr case study, with metric cards, charts and pull quotes. Then the
   [blog directory](https://girardjustin1.github.io/nimbus-webflow/?path=/story/blog-pages-blog-directory--default) and a
   [news article](https://girardjustin1.github.io/nimbus-webflow/?path=/story/blog-pages-news--dynamic-unit).
3. **[An embed](https://girardjustin1.github.io/nimbus-webflow/?path=/story/webflow-kit-embed-kit-metrics-charts-bar-chart--embed)**: what
   an author actually uses. Change the values, then copy the HTML.
4. **[Color](https://girardjustin1.github.io/nimbus-webflow/?path=/docs/foundations-color--docs)** and the other foundations: the
   rules every page and component is built on.
5. **[What’s inside](https://girardjustin1.github.io/nimbus-webflow/?path=/docs/start-here-what-s-inside--docs)**: the full inventory,
   section by section, for when you want the specifics.

Short on time? [How to read this](https://girardjustin1.github.io/nimbus-webflow/?path=/docs/start-here-how-to-read-this--docs)
has a five-minute path and a fifteen-minute path.

## 🗺️ Map of the Storybook

Five sections in the sidebar, in reading order: the work shown whole, how it ships, then
the parts it is made from. The first three are open when you arrive. Foundations and
Components start closed.

| Section | What’s inside |
| --- | --- |
| **Start Here** | Overview · How to read this · What’s inside |
| **Blog Pages** | The three Webflow-ready pages: **Blog Directory**, **Case Studies**, **News**. Then **Article Templates**: ten directory layouts and article layouts 01 to 11. Each article layout has five stories: The Nimbus Dynamic Unit, Ad Quality, Floors, Prebid Is Now Live, and an Enriched version with article components woven through |
| **Webflow Kit** | **Content Style Guide**: every native Rich Text element styled by the `blog-prose` class. **Image Sizes**: what to export for a post and how the live site crops it. **Embed Kit**: the Stylesheet and Charts runtime (installed once), then 19 embeds in four groups: Callouts & Quotes, Lists & Steps, Media & Meta, Metrics & Charts |
| **Foundations** | Color · Typography · Icons · Shape · Elevation · Logos · Imagery |
| **Components** | **Article Components**: the React version of each article block, in the same four groups as the Embed Kit. **Template Parts**: Navigation, Breadcrumbs and Footer, then the body pieces (buttons, badges, blog cards, category tabs, pagination, content sections, metrics, testimonials, newsletter, FAQ) |

Links to the older section names (Webflow Guide, Rich Text Editor, Styles, Blog Article
Templates, Templates Components) still work. They redirect to the new pages.

<p>
  <img src="src/start-here/art/mockup-case-study-macbook.jpg" alt="The Tumblr case study page on a MacBook" />
</p>

## 🎨 The system: brand and tokens

- **Brand:** Nimbus teal (`#08c6c7`) with pink (`#DA6EA3`), navy (`#003a5b`) and cream
  (`#F9F7F3`). The whole brand scale lives in [`src/styles/theme.css`](src/styles/theme.css)
  as `--color-brand-*` (25 to 950). Change those values and every component follows.
- **Tokens:** components use semantic classes (`text-primary`, `bg-brand-solid`,
  `border-secondary`), never raw palette values, in light and dark.
- **Typography:** Proxima Nova, self-hosted, on one type scale.
- **Storybook itself** wears the Nimbus application’s navigation: the dark sidebar, the
  Nimbus wordmark and the app’s page background. The Nimbus Design System Storybook uses
  the same theme ([`.storybook/nimbus-chrome.ts`](.storybook/nimbus-chrome.ts)), so the two
  read as one family.

## ✍️ How the content works

**Articles are data, not markup.** Each article is a list of typed blocks (`heading`,
`paragraph`, `quote`, `stat`, `metricsTable`, `checklist`, `keyTakeaway`, `faq` and more)
in [`src/content/blog/nimbus-articles.ts`](src/content/blog/nimbus-articles.ts). One
renderer, [`src/pages/blog/article-body.tsx`](src/pages/blog/article-body.tsx), maps each
block to its component. Edit an article once and every layout updates.

**Embeds are plain HTML.** The builders in [`src/webflow-embeds/`](src/webflow-embeds/)
produce the markup an author pastes into Webflow. The matching stylesheet is
[`blog-embeds.css`](src/webflow-embeds/blog-embeds.css). Charts draw themselves from a
`data-config` attribute, using Chart.js and one small script.

**Photos are local.** Imagery is self-hosted in `public/unsplash/`, not fetched at
runtime. To add more:

```bash
cp .env.example .env      # then set UNSPLASH_ACCESS_KEY=...
npm run fetch-images -- --query "programmatic advertising" --count 6
```

The script downloads the photos, records photographer credit and rebuilds the
Foundations → Imagery gallery. Unsplash demo keys allow 50 requests an hour; the script
prints what is left and stops before the cap.

## 🤝 Sister system

**Nimbus Design System** is the design system for the Nimbus publisher dashboard: every
screen of the product rebuilt on one style guide. The two share the Nimbus brand and
the same Storybook navigation. This one covers the blog, that one covers the product.

- Live: [girardjustin1.github.io/nimbus-v1](https://girardjustin1.github.io/nimbus-v1/)
- Repo: [github.com/girardjustin1/nimbus-v1](https://github.com/girardjustin1/nimbus-v1)

## 🚀 Run it locally

Requires Node 20 or newer.

```bash
npm install
npm run storybook          # the design system   → http://localhost:6006
npm run build-storybook    # static Storybook    → ./storybook-static
npm run dev                # Vite dev app        → http://localhost:5173
npm run build              # typecheck (tsc -b) and production build
```

If port 6006 is taken (the Nimbus Design System Storybook uses it too), run
`npx storybook dev -p 6010`.

The live Storybook is rebuilt and published to GitHub Pages by
[`deploy-storybook.yml`](.github/workflows/deploy-storybook.yml) on every push to `main`.

## 🗂 Project structure

```
.storybook/                    # Storybook config and the shared Nimbus theme
src/
├── start-here/                # the Start Here pages (overview, reading guide, inventory)
├── components/
│   ├── base/                  # core UI (buttons, inputs, badges, avatars…)
│   ├── application/           # larger patterns (tabs, table, charts…)
│   ├── foundations/           # tokens, logo, featured icons, imagery
│   └── marketing/             # blog sections, testimonials, metrics, article components
├── content/blog/              # Nimbus article data (typed blocks) and the photo index
├── pages/
│   ├── webflow-picks/         # the three Webflow-ready pages and the Embed Kit stories
│   ├── blog/                  # the article renderer and layout 11
│   ├── blog-posts/            # article layouts 01–10
│   └── blog-pages/            # directory layouts
├── webflow-embeds/            # embed builders, stylesheet and charts runtime
└── styles/                    # theme.css (brand tokens), globals, typography
public/unsplash/               # the self-hosted photo library
scripts/fetch-unsplash.mjs     # the Unsplash downloader
```

## 📐 Conventions

- **File names** are kebab-case (`stat-callout.tsx`).
- **React Aria** imports are prefixed `Aria*`, so they never clash with the project’s own components.
- **Colors** use semantic tokens (`text-primary`, `bg-brand-solid`), never raw palette classes.
- **TypeScript** throughout. `npm run build` runs the typecheck.

## Built with

React 19 · TypeScript · Tailwind CSS v4 · React Aria Components · Untitled UI React · Recharts · Chart.js · Storybook 10 · Vite

## License

Nimbus brand assets, copy and article content are property of Nimbus.
