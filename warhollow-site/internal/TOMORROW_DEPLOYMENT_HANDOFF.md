# Warhollow Public Website — Continue Tomorrow

## Current status

The indexing and deployment-surface remediation is complete in the working tree, but production has not been deployed. The checkout cannot write to its `.git` worktree metadata, and no authenticated Wrangler deployment tool is available in the current environment.

## What changed

- Cloudflare Pages output is explicitly `public/`, declared in the root `wrangler.toml`.
- Internal and historical material is preserved under `internal/` and excluded from public output.
- The approved Privacy Policy and Terms text is embedded directly in `public/privacy.html` and `public/terms.html`.
- Legal pages no longer fetch raw `.txt` files and remain readable without JavaScript.
- `public/` contains only intended HTML, JavaScript, CSS, product images, `robots.txt`, `sitemap.xml`, `_headers`, and `_redirects`.
- SEO, robots, canonical URLs, Google Ads tracking, portal links, and workspace-launch functionality are preserved.

## Validation completed

- Public output allowlist passed: 15 intended files.
- Embedded legal text matches the preserved internal source copies apart from surrounding whitespace.
- Public HTML references resolve within `public/`.
- JavaScript syntax checks passed.
- `git diff --check` passed.
- No internal documentation, backups, environment files, raw legal sources, or development artifacts are in `public/`.

## Deployment steps

From a checkout where `.git` is writable:

```bash
git add -A
git diff --cached --check
git commit -m "Separate public Pages output from internal site content"
git push origin HEAD:main
```

Confirm Cloudflare Pages uses the repository root and `public` as its build output directory. Use a blank build command or `exit 0` for this static site. The root `wrangler.toml` declares the same output directory.

## Production verification

After deployment, purge Cloudflare cache for the formerly exposed paths and verify they return genuine `404` responses:

```bash
for path in \
  PUBLIC_LAUNCH_HANDOFF.md \
  privacy-policy-november-2026.txt \
  terms-of-service-november-2026.txt \
  'privacy terms August.txt' \
  'terms of use August.txt'; do
  curl --fail --location --silent --show-error --output /dev/null \
    --write-out "$path %{http_code}\\n" "https://warhollow.com/$path" || true
done
```

Expected result: every path returns `404`.

Verify the intended public URLs and headers:

```bash
for url in \
  https://warhollow.com/ \
  https://warhollow.com/singapore \
  https://warhollow.com/privacy \
  https://warhollow.com/terms \
  https://warhollow.com/robots.txt \
  https://warhollow.com/sitemap.xml; do
  curl --fail --location --silent --show-error --dump-header - --output /dev/null "$url"
done
```

Confirm marketing pages return `200`, legacy `.html` paths return `301` to extensionless URLs, and no unexpected `X-Robots-Tag: noindex` appears on marketing pages.

## Search submission

- Google Search Console: verify the `warhollow.com` domain property, submit `https://warhollow.com/sitemap.xml`, then inspect `/` and `/singapore` and request indexing.
- Bing Webmaster Tools: verify the domain and submit `https://warhollow.com/sitemap.xml`.

## Caveat

Previous production exposure of the old root-level internal/raw files could not be conclusively confirmed from the current environment. Treat it as likely based on the former root deployment architecture and confirm the old URLs return `404` after deployment and cache purge.
