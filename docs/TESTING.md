# Test and acceptance plan

## Automated checks
- TypeScript and production build succeed.
- All registered tool routes produce HTML with unique titles, descriptions and headings.
- Sitemap contains only configured production URLs. Preview output has noindex.
- Processing tests cover valid images, unsupported and corrupt inputs, dimension validation and target-size failure.
- Verify MIME type and file extension match, and PDF page order follows selection.
- Check downloads for single and batch results.

## Browser checks
Test current Chrome, Firefox and Safari where available. Check mobile widths, keyboard-only navigation, visible focus, screen reader status announcements and file-picker fallback. Test transparent PNG to JPEG, rotated photos, large images and several files. Verify the UI remains responsive and errors allow recovery.

## Privacy and release
Inspect network requests during conversion to confirm image contents and filenames are never transmitted. Verify privacy copy matches actual behavior. Check links, metadata, canonical URLs, robots, sitemap and HTTP 404 on the deployed host. Check page speed with a mobile profile. Record tested browsers, results and untested cases in the milestone report.

