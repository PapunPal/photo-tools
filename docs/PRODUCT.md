# Product specification

## Purpose
Help worldwide users convert and prepare images quickly for forms, websites and sharing. English first. Support mobile and desktop. No login or payment in the first release.

## Launch tools
| Route | Input | Output and behavior |
|---|---|---|
| /jpg-to-png/ | JPEG | PNG at original dimensions |
| /png-to-jpg/ | PNG | JPEG with white default background for transparency and a configurable color |
| /webp-to-jpg/ | WebP | JPEG with the same background handling |
| /compress-image/ | JPEG, PNG, WebP | Show size before and after. Offer quality control for supported lossy formats and a target maximum KB when feasible |
| /resize-image/ | JPEG, PNG, WebP | Width and height in pixels, aspect ratio locked by default; validate positive dimensions |
| /image-to-pdf/ | JPEG, PNG, WebP | One PDF with one image per page, in user-selected order, fitted without stretching |

## Shared flow
Choose or drop files, preview, adjust options, run, view results, download. Allow removing files and clearing the session. Support batches for conversions and resizing, with individual downloads and a ZIP for multiple outputs. For PDF, allow reordering images before generation. Clearly display supported formats.

## Boundaries
All processing happens locally. No image uploads, saved history, accounts or payments. Reject invalid files with actionable messages. Limit concurrency and enforce sensible memory and dimension limits determined through testing. Explain when target size cannot be reached without further quality or dimension changes. PNG quality sliders do not provide lossy compression. Conversion may remove metadata; disclose this and avoid promising metadata preservation. Animated images and HEIC are outside launch scope.

## Success
Users can complete each task on mobile and desktop with understandable results and no server upload. Measure aggregate usage only after privacy review and owner approval.

