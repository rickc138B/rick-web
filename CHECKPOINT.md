# Rick Web Checkpoint — 2026-03-22

## Current working branch
- `feat/lab-homepage-merged-winners`

## What changed this session

### Structural / product direction
- Reframed the site away from a generic splash page and toward a **digital lab / archive / transmission space**.
- Homepage now follows a stronger lab-entrance structure:
  - hero scene
  - Work / Lab Notes / Thoughts entry cards
  - About the lab section
  - homepage gallery
  - latest/live section
- Added a dedicated `/about` page scaffold and replaced placeholder framing with more intentional lab-world copy.

### Wallet / build stabilization
- Temporarily disabled RainbowKit / WalletConnect dependencies so the site can build and run cleanly without `NEXT_PUBLIC_PROJECT_ID`.
- Replaced wallet-dependent components with safe placeholders for now.
- `next build` was made to pass repeatedly after those removals.

### Homepage design iterations
- Reworked the homepage to be **mobile-first** and less brittle on small screens.
- Integrated the Martha lab hero image into the homepage.
- Shifted the design direction toward:
  - less glossy UI
  - less border-heavy panels
  - quieter, more restrained atmosphere
  - world-first, UI-second
- Reduced the overly large “scene note” into a much smaller annotation.
- Added subtle ambient motion / lab atmosphere using lightweight CSS layers instead of heavy JS particles.
- Softened the boxed-card feeling so the homepage feels more like entering a place.
- Reworked the lower homepage section to feel grounded in the same world instead of floating as separate slabs.

### Martha image integration
- Created and used a set of website-ready Martha assets under:
  - `public/martha-variants/`
- Also copied them into:
  - `assets/martha/`
  - `public/gallery/`
- Current homepage lower-left “Lab presence” slot uses a **placed figure composition** instead of a hidden background image.
- Added a secondary background-support Martha figure behind the main one for depth.
- Observation rail image was left intact while the left panel was iterated separately.

### Homepage content / copy
- Replaced placeholder homepage/latest copy with project-derived text.
- Added `lib/labContent.ts` to hold structured project, note, and thought copy.
- Work, Lab Notes, and Thoughts pages now use generated content based on real project docs rather than dummy placeholders.

### Card / section changes
- Replaced stale reused green thumbnails with fresher Martha/world thumbnails.
- Increased mobile card image height and aligned images toward the top on mobile.
- Changed “What’s live right now” from cramped desktop cards into a **stacked feed** layout.

### Gallery
- Added an Instagram-style gallery component with modal/lightbox behavior:
  - responsive square grid
  - click to open
  - prev/next arrows
  - Escape / outside click to close
- Gallery is now on the **homepage**, directly below the “About the lab” section.
- Uses images from:
  - `public/gallery/` (review shots + copied Martha variants)
- There were no separate lore-image files found elsewhere on disk beyond the Martha/site assets already in use.

## Important current state
- The site preview has been repeatedly disrupted by a **stale Next.js dev cache / missing chunk** issue (`Cannot find module './989.js'` and similar). This is a dev-server/cache problem, not necessarily broken app logic.
- Current workaround each time:
  1. kill `next dev`
  2. remove `.next`
  3. restart dev server on port `3005`
- If continuing later, consider moving off fragile long-running `next dev` preview flow to a more stable preview method.

## Preview URL used during session
- `http://100.75.77.77:3005`

## Key commits made this session
- `c2b7990` — Scaffold lab homepage and about page
- `1a492f0` — Polish homepage layout for mobile
- `10ac5be` — Reframe homepage as integrated lab scene
- `16c5167` — feat: add subtle ambient motion to homepage
- `3d43492` — feat: unify homepage glass surfaces
- `74727b3` — Ground lower homepage section in lab environment
- `881711b` — Refine homepage surfaces with softer depth
- `4a1f051` — Replace placeholder lab copy with project-derived content
- `afacba7` — Refresh homepage section thumbnails
- `ce0498a` — Refine homepage live section into stacked feed

## Branches created / used
- `feat/lab-homepage-reframe`
- `experiment/lower-homepage-bg-treatment`
- `experiment/lower-homepage-martha-inhabited`
- `experiment/lower-homepage-martha-asset-rotation`
- `feat/lab-homepage-merged-winners` ← current branch used as the main combined working line

## Current uncommitted work to be aware of
There are live local changes on top of the current branch from later image swaps / gallery relocation / small homepage adjustments after the last clean commits. Before resetting or switching contexts, expect there may be **uncommitted modifications** in the working tree.

## Recommended next steps after reset
1. Commit the current uncommitted state on `feat/lab-homepage-merged-winners`
2. Stabilize preview flow so cache issues stop interrupting review
3. Replace any remaining weak thumbnail/image choices with final Martha assets
4. Continue refining homepage only in small, surgical steps
5. Then move on to stronger page identities for Work / Lab Notes / Thoughts / About
