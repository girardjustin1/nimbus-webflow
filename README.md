<p>
  <img src="logos/Nimbus-blue.svg" alt="Nimbus" height="40" />
</p>

# Nimbus Blog Design

A design system for the [Nimbus](https://www.nimbus.co) blog: the directory, case
studies and news, designed as one system and shipped as pieces an author pastes into Webflow.

### [Open the live Storybook →](https://girardjustin1.github.io/nimbus-webflow/)

<p>
  <a href="https://girardjustin1.github.io/nimbus-webflow/">
    <img src="src/start-here/art/mockup-blog-directory-imac.jpg" alt="The Nimbus blog directory on a desktop display" />
  </a>
</p>

## The case in four lines

- **Problem.** In Webflow an article body is one Rich Text field. Plain text is easy there. A metric, a chart or a pull quote is not.
- **Explored.** [Eleven article layouts](https://girardjustin1.github.io/nimbus-webflow/?path=/story/blog-pages-article-templates-02--enriched) and [ten directory layouts](https://girardjustin1.github.io/nimbus-webflow/?path=/story/blog-pages-article-templates-blog-directory--page-01), all on the same real Nimbus articles.
- **Chosen.** Three pages: the [blog directory](https://girardjustin1.github.io/nimbus-webflow/?path=/story/blog-pages-blog-directory--default), a [case study](https://girardjustin1.github.io/nimbus-webflow/?path=/story/blog-pages-case-studies--tumblr-case-study) and a [news article](https://girardjustin1.github.io/nimbus-webflow/?path=/story/blog-pages-news--floors).
- **Shipped.** The richer blocks became [HTML embeds](https://girardjustin1.github.io/nimbus-webflow/?path=/story/webflow-kit-embed-kit-metrics-charts-bar-chart--embed) with one [stylesheet](https://girardjustin1.github.io/nimbus-webflow/?path=/story/webflow-kit-embed-kit-stylesheet--stylesheet). An author edits, copies and pastes.

## Where to look

| If you have | Open |
| --- | --- |
| **1 minute** | [Overview](https://girardjustin1.github.io/nimbus-webflow/?path=/docs/start-here-overview--docs): the whole case on one page |
| **5 minutes** | [The Tumblr case study](https://girardjustin1.github.io/nimbus-webflow/?path=/story/blog-pages-case-studies--tumblr-case-study), then [an embed you can edit](https://girardjustin1.github.io/nimbus-webflow/?path=/story/webflow-kit-embed-kit-callouts-quotes-pull-quote--embed) |
| **15 minutes** | [How to read this](https://girardjustin1.github.io/nimbus-webflow/?path=/docs/start-here-how-to-read-this--docs): a guided path through every section |
| **A specific question** | [What’s inside](https://girardjustin1.github.io/nimbus-webflow/?path=/docs/start-here-what-s-inside--docs): the full inventory |

<p>
  <img src="src/start-here/art/mockup-case-study-imac.jpg" alt="The Tumblr case study page on a desktop display" width="49%" />
  <img src="src/start-here/art/mockup-blog-phones.jpg" alt="A news article and its radar chart on two phones" width="49%" />
</p>

## What’s in it

| | | |
| --- | --- | --- |
| **3** pages ready for Webflow | [Directory](https://girardjustin1.github.io/nimbus-webflow/?path=/story/blog-pages-blog-directory--default) · [Case study](https://girardjustin1.github.io/nimbus-webflow/?path=/story/blog-pages-case-studies--tumblr-case-study) · [News](https://girardjustin1.github.io/nimbus-webflow/?path=/story/blog-pages-news--dynamic-unit) | The finished work |
| **19** paste-in embeds | [Pull quote](https://girardjustin1.github.io/nimbus-webflow/?path=/story/webflow-kit-embed-kit-callouts-quotes-pull-quote--embed) · [Stat callout](https://girardjustin1.github.io/nimbus-webflow/?path=/story/webflow-kit-embed-kit-callouts-quotes-stat-callout--embed) · [Bar chart](https://girardjustin1.github.io/nimbus-webflow/?path=/story/webflow-kit-embed-kit-metrics-charts-bar-chart--embed) | What an author uses |
| **2** author guides | [Content style guide](https://girardjustin1.github.io/nimbus-webflow/?path=/story/webflow-kit-content-style-guide-rich-text-elements--rich-text-elements) · [Image sizes](https://girardjustin1.github.io/nimbus-webflow/?path=/docs/webflow-kit-image-sizes--docs) | How to write and export for the blog |
| **7** foundations | [Color](https://girardjustin1.github.io/nimbus-webflow/?path=/docs/foundations-color--docs) · [Typography](https://girardjustin1.github.io/nimbus-webflow/?path=/docs/foundations-typography--docs) · [Icons](https://girardjustin1.github.io/nimbus-webflow/?path=/docs/foundations-icons--docs) · [Shape](https://girardjustin1.github.io/nimbus-webflow/?path=/docs/foundations-shape--docs) · [Elevation](https://girardjustin1.github.io/nimbus-webflow/?path=/docs/foundations-elevation--docs) · [Logos](https://girardjustin1.github.io/nimbus-webflow/?path=/docs/foundations-logos--docs) · [Imagery](https://girardjustin1.github.io/nimbus-webflow/?path=/docs/foundations-imagery--docs) | The rules underneath |
| **44** components | [Blog cards](https://girardjustin1.github.io/nimbus-webflow/?path=/docs/components-template-parts-body-blog-cards--docs) · [Navigation](https://girardjustin1.github.io/nimbus-webflow/?path=/docs/components-template-parts-navigation--docs) · [Key takeaway](https://girardjustin1.github.io/nimbus-webflow/?path=/story/components-article-components-callouts-quotes-key-takeaway--default) | The parts pages are built from |

Article art, customer quotes and headshots are what the live blog publishes. Sample people are fictional, with generated portraits.

## Sister system

[**Nimbus Design System**](https://girardjustin1.github.io/nimbus-v1/) covers the Nimbus
publisher dashboard. This one covers the blog. They share the brand and the same Storybook
theme. [Its repository →](https://github.com/girardjustin1/nimbus-v1)

## For the curious: how it is built

| To understand | Read |
| --- | --- |
| The brand colors and tokens | [`src/styles/theme.css`](src/styles/theme.css) |
| How an article is stored as typed blocks | [`src/content/blog/nimbus-articles.ts`](src/content/blog/nimbus-articles.ts), rendered by [`article-body.tsx`](src/pages/blog/article-body.tsx) |
| What gets pasted into Webflow | [`src/webflow-embeds/`](src/webflow-embeds/) and its stylesheet, [`blog-embeds.css`](src/webflow-embeds/blog-embeds.css) |
| Where the imagery comes from | [`public/news/`](public/news/), indexed in [`news-images.ts`](src/content/blog/news-images.ts) |
| How the Storybook is themed | [`.storybook/nimbus-chrome.ts`](.storybook/nimbus-chrome.ts) |
| The Start Here pages as source | [Overview](src/start-here/overview.mdx) · [How to read this](src/start-here/how-to-read-this.mdx) · [What’s inside](src/start-here/whats-inside.mdx) |
| Code conventions | [`CLAUDE.md`](CLAUDE.md) |
| How the live site is published | [`deploy-storybook.yml`](.github/workflows/deploy-storybook.yml), on every push to `main` |

## Run it locally

Requires Node 20 or newer.

```bash
npm install
npm run storybook    # http://localhost:6006
```

**Built with** React 19 · TypeScript · Tailwind CSS v4 · React Aria Components · Untitled UI React · Recharts · Chart.js · Storybook 10 · Vite

Nimbus brand assets, copy and article content are property of Nimbus.
