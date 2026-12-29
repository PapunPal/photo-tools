# Photo Tools

A static Astro and TypeScript website for converting and preparing images entirely in the browser. The working brand is configurable. No production domain is assumed.

## Local setup

Install Node.js 22.19 or newer and npm. Open PowerShell in this folder and run

```powershell
npm ci
npm run dev
```

Open the local URL printed by Astro, usually http://localhost:4321/. The development server remains running until you press Ctrl+C.

To verify and build

```powershell
npm run check
npm run build
npm test
npm run preview
```

The tests read the generated `dist/` directory, so build before testing. The preview command serves the built site locally.

## Features

- JPG to PNG, PNG to JPG and WebP to JPG with batch selection and downloads
- Image compression with quality and optional target KB controls
- Pixel resizing with an optional aspect ratio lock
- Image to PDF with page reordering
- Drag and drop, file picker, previews, removal, progress and error messages
- Individual downloads and ZIP archives for multiple results
- Responsive static pages, keyboard controls, page metadata, internal links and a custom 404
- Local processing without accounts, uploads, analytics, advertising or payments

## Configuration

Set `PUBLIC_BRAND` to change the visible name. Set `PUBLIC_CONTACT_EMAIL` to an owner-approved public address to display an email link on the contact page. Without it, visitors can save a feedback note locally. No mail service is included.

Set `SITE_URL` to the actual HTTPS origin only for the production build. It must contain no path, query or fragment. With no site URL, pages include noindex metadata and the sitemap contains no URLs. Production builds generate canonical URLs and a sitemap. Keep the variable unset for preview deployments.

Example PowerShell commands using the owner-provided origin

```powershell
$env:SITE_URL = Read-Host 'Production HTTPS origin'
$env:PUBLIC_BRAND = 'Photo Tools'
npm run build
Remove-Item Env:SITE_URL
```

Astro reads public variables through its environment handling. Set `SITE_URL` in the shell or hosting build environment, since the Astro configuration reads the process environment. The sample `.env.example` documents available values. Astro telemetry is disabled by the project CLI wrapper.

## Project structure

```text
src/
  components/        Shared icons, cards and uploader
  data/tools.ts      Tool registry and brand
  layouts/           Shared HTML layout and metadata
  lib/               Image processing, PDF and ZIP helpers
  pages/             Static routes, sitemap and robots
  styles/            Responsive styles
public/              Site icon
scripts/             Astro command wrapper
tests/               Automated tests and synthetic image fixtures
docs/                Original specifications and decision log
dist/                Generated static output
```

## Future Cloudflare Pages deployment

Deployment requires owner approval. In the Cloudflare Pages dashboard, connect the repository and select this project directory as the root. Use the build command `npm run build` and output directory `dist`. Set the Node version to 22.19 or newer. Configure `SITE_URL` with the chosen HTTPS origin for production only. Leave it unset in preview environments. Set the optional brand and contact email as needed.

After an approved deployment, verify direct tool URLs, the 404 response, canonical links, robots.txt and sitemap.xml. Preview pages carry noindex when built without a site URL. Search Console verification and sitemap submission can follow owner approval. Analytics and ads remain disabled.

Cloudflare reference: https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/

## Limits and behavior

Files are limited to 30 MB each, 20 per batch, 8192 pixels per side and 24 megapixels per image. Processing is sequential to reduce peak memory. Browser memory limits can still affect large batches. Animated images and HEIC are unsupported. Re-encoding may remove metadata and color profiles. PDF pages use JPEG rendering with a white background and margins. PNG quality controls cannot reduce quality, and a target size may be unreachable. Results report this when applicable.

Browser support depends on Canvas encoding and ImageBitmap decoding. Current Chrome, Firefox and Safari should be checked on target devices before launch. Browser review covered the homepage and a two-image JPG-to-PNG conversion in the available local browser. Other browser engines, mobile devices and field performance remain to be verified.

## Verification

Automated tests cover validation, dimensions, target failure, MIME fallback, animated images, PDF page order, ZIP naming and static metadata. Run the check, build and test commands above after changes. Browser-based tests of real image codecs and downloads across all supported devices remain useful release checks.

The ZIP and PDF libraries are JSZip and pdf-lib, loaded on demand. Their upstream documentation is available at https://stuk.github.io/jszip/ and https://pdf-lib.js.org/.

