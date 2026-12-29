# Architecture

## Stack
Astro static output and TypeScript. Use CSS variables and responsive CSS. Browser Canvas and image decoding APIs handle supported formats. Choose maintained, appropriately licensed PDF and ZIP libraries after checking their documentation. Load heavy libraries only when needed.

## Suggested structure
src/pages/index.astro
src/pages/[tool].astro
src/pages/about.astro
src/pages/privacy.astro
src/pages/contact.astro
src/pages/404.astro
src/layouts/BaseLayout.astro
src/components/ToolUploader.astro
src/components/ToolCards.astro
src/data/tools.ts
src/lib/image-processing.ts
src/lib/pdf.ts
src/lib/downloads.ts
src/styles/
public/
tests/

## Implementation
Generate routes from an explicit tool registry using Astro static paths. Store unique page titles, descriptions, instructions and related links in that registry. Keep image processing independent of UI controls. Use object URLs for previews and revoke them when no longer needed. Limit concurrent work, handle failed decoding and verify actual output MIME types. Test orientation, transparency and memory behavior. Use browser workers where profiling shows a benefit.

## Configuration
Provide a configurable site URL and working brand. Generate production canonicals and sitemap from the configured URL. When no production URL is set, mark the build as a preview and omit production canonical/sitemap URLs. Keep preview deployments out of search indexes. Never hardcode a guessed domain.

## Hosting
Recommend Cloudflare Pages for static hosting, subject to checking current terms and limits. No backend or database needed for launch. Document local install, dev, test and build commands in the implementation README. Deployment and third-party integrations require owner approval.

