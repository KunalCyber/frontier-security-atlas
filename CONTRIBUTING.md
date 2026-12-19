# Maintaining Frontier Security Atlas

## Proposing an update

Include the exact model version or program name, the date you checked it and a primary source that supports the change. Note eligibility, geography and account restrictions where relevant. Keep personal data, application details, credentials and private screenshots out of the repository.

## Where to make changes

| Files in public/ | Purpose |
| --- | --- |
| catalog.js | Models, direct access routes, partner IDs, featured evaluations, editorial order and defensive projects |
| directory.js | Security projects, AI assessment platforms and modified-model providers |
| programs.js | Eligibility summaries, stable program identifiers, Finder rules and destination mapping |
| access.js | Program guide, Finder and comparison interface |
| index.html and state.js | Early theme initialization and stored preferences |
| app.js | Index, charts, filters, saved items, comparison state and CSV |
| briefs.js and pdf-fonts.js | Executive PDF layout and embedded Geist font subsets |
| app.css and programs.css | Shared layout, themes, responsive rules and program views |
| _headers | Response policy for the static site |

The short theme script in index.html runs before the first paint. Its exact SHA-256 hash is authorized in _headers. After reviewing a change to that script, update the hash shown by the catalog test. Keep other JavaScript in local files. The favicon’s embedded stylesheet has its own hash in _headers. The portable edition authorizes its embedded scripts and styles by hash at build time.

Keep identifiers stable. Bookmarks, shared links and benchmark records rely on them. Match partners and application variants by ID. A renamed display label must leave the destination unchanged. Treat all new content as reviewed, local data. Keep source URLs on HTTPS. Escape text where it enters HTML and check every export for unexpected active content.

## Editorial checks

1. Confirm the exact model and price basis. Store USD per million uncached input and output tokens as a pair, or use null for an unknown price. Specify when long-context pricing applies.
2. Add each model once to the editorial order. Link a representative evaluation to the precise version tested. Record the metric, units, direction, limits and source. Mark incompatible scores as unranked.
3. Verify who can apply, which account receives approval and whether the provider allows client delivery. Use a direct official application when one exists. Label a registration, sign-in, sales inquiry or invitation accurately.
4. When a Finder choice changes, add a test for a valid result and a case where a relevant constraint prevents a match. Check the primary action in the result, comparison, PDF and reopened guide.
5. Check project purpose, owner, license, activity and archived status. Keep shared AI testing projects in one list. Exclude collections of third-party skills. For provider offerings, distinguish published plans, proposals and unverified claims.
6. Update the overall review date after a full data review. A single correction does not refresh all sources.

## Before a release

Run `node scripts/guides.cjs` to refresh the README directory and the seven GitHub guides from the catalog. Edit text outside the README's `<!-- atlas:… -->` markers directly. Change generated content in `scripts/readme.cjs` or the catalog. Run `node scripts/guides.cjs --check` to detect drift without writing files.

When coverage changes, update the summary artwork and the 1920 × 640 Evidence Map banner in Figma. Save the exports as `docs/assets/index.png` and `docs/assets/evidence-map.png`. Each highlighted square represents a recorded model result in a benchmark view. Cloudflare Pages serves only `public/` from `main` with no build step.

- Run the commands in the [README](README.md#local-verification). Review expected snapshot changes against the source before updating assertions. Check text, application links and page breaks on representative PDFs.
- Review keyboard navigation, empty search results, direct links, both themes and phone layouts. The exhaustive tests check generated PDF text and links. A visual inspection is still needed for layout changes.
- Keep runtime files inside the explicit list in [scripts/package.py](scripts/package.py). Retain font and icon notices. Keep internal research, identity studies, local dependencies and generated downloads outside source control.
- Verify real provider destinations without submitting an application. A sign-in page only confirms the route to authentication. Confirm the final destination separately when authenticated access is available.
- Check the GitHub security alerts and confirm CodeQL finishes for both JavaScript and Python. Report sensitive issues through [private security reporting](https://github.com/KunalCyber/frontier-security-atlas/security/advisories/new).
- Verify the hosted release's headers, load time, direct links and downloads. Record any unresolved provider checks. Obtain maintainer approval before publishing.
