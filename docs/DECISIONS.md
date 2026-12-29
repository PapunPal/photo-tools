# Decisions

## Proposed defaults
- Working label Photo Tools. Final brand and domain deferred.
- Six launch tools, built incrementally and published when ready.
- Astro with TypeScript and static output.
- White, navy and indigo interface.
- Local processing without accounts or a database.
- Cloudflare Pages recommended for hosting, subject to owner choice.
- Search Console and optional Cloudflare Web Analytics after launch and approval.
- Free tools with possible display ads later.

## Open decisions
Final brand and domain, production host, analytics activation, ad provider and timing. None block local development.

## Change log
Record date, decision, reason and affected documents when a default changes.


## Implementation notes — 2026-12-27

- The launch brand remains configurable. No production origin or public contact address was supplied. Preview builds use noindex metadata and an empty sitemap until an origin is configured.
- Processing is sequential with a 30 MB file limit, 20 files per batch, 8192 pixels per side and 24 megapixels per image to bound browser memory use.
- PDF pages use white backgrounds, margins and JPEG rendering. Transparent images therefore flatten for PDF.
- The contact page offers a local feedback note until a public email address is configured.
- Browser review covered the homepage and a two-file JPG-to-PNG conversion. Cross-browser and mobile-device checks remain release tasks.
