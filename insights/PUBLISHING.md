# Insights publishing

## One article, one Markdown file

1. Finish the article through the editorial review workflow. Keep unpublished material outside this public repository.
2. Once editorially approved, place its optimized hero artwork in `insights/assets/` and create a Markdown file in `insights/content/`.
3. Open a review branch / pull request. Vercel builds a preview; review the index, article page and mobile layout. Do not merge until deployment approval.
4. Merge the approved PR. The production build updates the article, index, related articles, SEO metadata, sitemap and RSS automatically. No other HTML needs to be edited.

Example Markdown (save as `article-slug.md`):

```markdown
---
{
  "title": "Article title",
  "slug": "article-slug",
  "description": "A concise article summary.",
  "date": "2027-01-05",
  "category": "Product marketing",
  "tags": ["Positioning", "Go-to-market"],
  "image": "/insights/assets/article-slug.webp",
  "imageAlt": "Describe the artwork in context.",
  "featured": false,
  "draft": false
}
---

Opening paragraph.

## First section

Article body.
```

Metadata is a JSON object inside the standard front-matter delimiters. This keeps validation deterministic and avoids another dependency. Use one H1 per page: the generator produces it from the title. Use H2/H3 headings in the Markdown body. Use absolute HTTPS links or root-relative website links. Inline visuals must be local approved artwork with descriptive alt text.

- Set `featured: true` for at most one article; otherwise the most recent article is featured.
- To update an article without changing its URL, edit its Markdown and optionally add an `updated` date (YYYY-MM-DD). Keep the slug stable.
- `draft: true` prevents page generation but **does not make a public GitHub file private**. Do not commit unpublished work.
- Future dates are metadata, not a scheduler; merge only when publication is authorized.
- Preview-only illustrative posts appear only if there are no approved articles. They carry noindex and never appear in production, RSS or the article sitemap.
- No stock/demo copy should be published as Brett's work.

## Architecture and local checks

```
insights/
  content/                 approved Markdown files
  assets/                  approved editorial artwork
  article.template.html    shared page shell
  signup.template.html     shared Kit subscription embed
  insights.css             editorial and added-navigation styles
  build.js                 deterministic static generator
  build.test.js            publishing regression checks
  PUBLISHING.md
```

`npm install` (Node 22 or later), `npm test`, `npm run preview`, then serve `dist/` locally. `npm run build` makes the production build. Vercel uses the same command and serves only `dist/`. The existing static assets and pages are copied byte-for-byte into the output; Insights navigation is added only to the Insights pages. Adding Insights links to the other site pages requires a separate approved change. It reads the current homepage header and footer for Insights pages each time. Sources, templates and scripts are never copied to the deployment. The existing rewrite rules remain in vercel.json.

Do not edit generated files. Review changes to the build configuration in a Vercel preview before deployment. The empty live index is marked noindex and excluded from the sitemap until the first approved article is published. Sample content stays preview-only. The signup form is generated from `signup.template.html` on every Insights page. It posts directly to Kit, with free-plan attribution and invisible reCAPTCHA. If settings change in Kit, refresh the raw HTML embed while preserving the site styling, accessibility hooks and success-only GA4 event. Test subscription and confirm it appears in Kit before approving production deployment. No subscriber data is sent to GA4 by the custom event.
