# Sumanth Kumar | Portfolio v2

A static, single-page portfolio. Open `docs/index.html` directly or serve the `docs/` directory. No application backend, npm install, API key, remote fonts, external JavaScript, CDN or analytics is required.

## Build and verify

From the extracted directory, use Python 3.9+ with the standard library:

```sh
python3 build.py
python3 check.py
```

For the reproducibility test, run:

```sh
python3 check.py --twice
```

This performs two clean builds. Each replaces only `docs/`, runs all checks and prints a SHA-256 digest of the sorted file path and content-hash manifest. Different file names or bytes cause failure. File modification times are not compared. The build does not read the network or clock. Keep hand edits in `src/`, not `docs/`.

For a local preview, run `python3 -m http.server 8000 --bind 127.0.0.1 --directory docs` and open [the local site](http://127.0.0.1:8000/). Stop the local server with Ctrl+C.

## GitHub Pages

The ready-to-serve directory is `docs/`, including a `.nojekyll` marker and one-page sitemap. Static paths are relative. The assumed Pages URL in `src/content.json` is `https://chsktg1.github.io/portfolio-v2/`; it is a configuration default, not an indication that a site or repository exists.

If the intended repository name or host differs, set `site` to the final HTTPS URL with a trailing slash and run the two-pass check again. This updates the canonical URL, Open Graph URLs and sitemap together. If you later decide to publish, put the extracted contents at the repository root and select the branch's `/docs` directory as the Pages source. Nothing in these scripts publishes, pushes or sends messages.

## Content and design

- `src/index.html` is the page template. Employment, education, hero copy and metadata structure live here.
- `src/content.json` contains profile URLs, categories, descriptions, featured IDs, earlier projects and skills. The three editorial selections also appear in the complete index. Skills reflect technologies named in the supplied work.
- `src/art.py` and `src/icons.py` draw inline vector artwork. `src/base.css` defines local fonts, type, color, focus and motion rules; `src/style.css` covers layouts and controls. The bundled DM Sans and IBM Plex Mono font files include their SIL Open Font License texts in `assets/`.
- `src/assets/preview.png` is a local 1200 × 630 social card rendered from the opening artwork and text. Replace it if the identity or opening copy changes. Like the favicon, it is a source asset copied unchanged by the build.
- `src/app.js` enhances native HTML. With scripting off, the full grouped list and profile links are visible, individual archive disclosures work, and the theme follows the system. With scripting on, visitors can switch themes, filter by category or expand all archive descriptions. Theme changes are per page load. Motion is optional and respects reduced-motion preferences.

The supplied v2 brief refers to a v1 brief and ZIP that were not available. The implementation uses the v2 design request and facts. Twelve builds without supplied descriptions are linked by name under “More builds” rather than assigned speculative functions. The webcam prototype uses its explicit v2 description. The two archive entries without notes are plain titles rather than empty disclosures. Empty descriptions can be filled in directly in the JSON when approved copy is available.

## What the checks mean

`check.py` carries its own expected names and destinations, independent of the source data. It checks the HTML rather than just looking for strings in JSON or scripts. It requires one card per repository in the main catalog, correct repository-to-link mapping, all earlier project titles, LSEG and Verizon work, the profile links, heading structure, sections, filter targets, internal references, local resources, CSS safeguards, metadata, image dimensions and sitemap consistency.

The privacy scan checks generated text files, markup and extracted body text for common personal contact, street, immigration and pay patterns. City and state are intentional. The scan is heuristic, not a substitute for reviewing new copy and binary assets. Link verification is offline against the brief; it does not check live host availability, repository visibility or test outcomes. If the approved inventory changes, update the independent expected lists in `check.py` too.

For manual QA after edits: use Tab and Enter to navigate, switch themes, cycle through the filters and return to All, expand individual and grouped archive rows, then repeat with JavaScript off. Check narrow screens, system dark mode and reduced motion. The delivered build was also exercised in Chromium with light and dark themes, keyboard input, JavaScript disabled and automated accessibility checks.
