# SEO specification

## Search intent
Each tool page should answer a distinct task. Prioritize working tools and clear instructions. Potential queries include compress image to 100 KB, resize image pixels, JPG to PNG, PNG to JPG, WebP to JPG and images to PDF. Validate demand and competing results before expanding content.

## Technical requirements
- Generate a separate static HTML page for each tool with a stable descriptive URL.
- Include a unique title, meta description, main heading and useful original instructions in initial HTML.
- Link all tools from the homepage and link relevant tools to each other with normal anchor links.
- Set canonical URLs to the configured production origin and use consistent trailing slash handling.
- Generate sitemap.xml with canonical indexable pages only. Provide robots.txt and a real 404 response.
- Prevent preview sites from being indexed with noindex headers or metadata. Do not block crawlers from seeing noindex.
- Use truthful social metadata. Add structured data only when applicable and accurate.
- Keep initial JavaScript small, lazy-load libraries and avoid layout shifts.

## Content quality
Explain each tool's actual options, limitations and steps. Avoid copied descriptions, keyword stuffing and near-identical pages for every size. Add a dedicated page only when it offers a distinct useful experience.

## After launch
With owner approval, verify Google Search Console, submit the sitemap and inspect representative URLs. Review impressions, clicks, queries and indexing problems. Use Cloudflare Web Analytics if approved for visitor and performance metrics. Review privacy requirements before adding any measurement or advertising. Track no filenames or image content.

## Performance targets
Aim for good Core Web Vitals at the 75th percentile when field data exists. Test mobile performance and monitor real-user data when available.

## References
Google SEO starter guide https://developers.google.com/search/docs/fundamentals/seo-starter-guide
Google JavaScript SEO https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
Cloudflare Web Analytics https://developers.cloudflare.com/web-analytics/about/

Ranking first and indexing are never guaranteed.

