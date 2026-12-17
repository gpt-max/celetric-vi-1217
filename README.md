# Celetric · Brand System

A static, bilingual edition of the Celetric visual identity manual. Open the site root for the overview. Chapter 13 contains six animated backgrounds, still images and presentation downloads.

## Static hosting

| Setting | Value |
| --- | --- |
| Branch | `render` |
| Root directory | Leave blank |
| Build command | `sha256sum --quiet -c SHA256SUMS` |
| Publish directory | `./site` |

All 182 files are ready to serve. The checksum check runs at the repository root. No application server, installation, or API keys are needed.

Apply `X-Robots-Tag: noindex` and `Referrer-Policy: no-referrer` to all paths in the hosting dashboard. The HTML includes a robots meta tag. Serve the supplied 404 page for missing paths.

## Entry points

- Chinese edition at `/?view=A&lang=zh`
- English edition at `/?view=A&lang=en`
- Backgrounds at `/?view=pattern&lang=zh` or `/?view=pattern&lang=en`
- Web component at `/a3/silk-bg.zip`
- Slide assets at `/a3/silk-slides.zip`
