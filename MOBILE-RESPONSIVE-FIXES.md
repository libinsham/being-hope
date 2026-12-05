# Being Hope – mobile responsive fixes

## Changes
- Removed the old Kidhope off-canvas mobile menu and language-flag markup from the globally rendered `BodyExtras` component.
- Removed the global `BodyExtras` render from `SiteChrome`, so the duplicate legacy navigation cannot appear on every route.
- Added a dedicated React mobile navigation component at `components/layout/MobileNavigation.tsx`.
- Connected the new mobile navigation to `components/layout/Header.tsx`.
- Added responsive header, drawer, image, Elementor-container, content-width, and footer stacking rules to `styles/common.css` and each route's `page.css`.

## Run locally
From the `site` directory:

```bash
npm install
npm run dev
```

Check these viewport widths in browser responsive mode:
- 360 × 800
- 390 × 844
- 430 × 932
- 768 × 1024
- 1024 × 768
- 1280 × 800

Also test opening and closing the mobile menu, expanding About Us and Our Works, tapping a link, and scrolling the drawer.

Note: this is a source-level responsive cleanup. A live browser/device QA pass still needs to be run in your local environment.

## Second pass – fixes
- **Page banners:** every inner page was showing the "Contact Us" banner; each page now shows its own title (`SiteChrome fixerTitle`, `HeaderFixer title`).
- **What We Do:** its page.css hid `#masthead`/`#colophon`, so header and footer vanished; those rules were removed. Fixed "ForPeople" typo.
- **Desktop nav:** Home links to `/`; About Us (What We Do, Where We Work) and Our Works (Our Events, Become a Volunteer) now have working hover/focus dropdowns. Duplicate "Events" removed from the mobile drawer.
- **Home hero:** the Slider Revolution hero used fixed pixel positions and was cut off on phones; replaced with a responsive `Section01` (CSS in `app/page.css`).
- **Carousels:** Swiper slides (770px wide) overflowed on phones; below 900px they are now native swipe/scroll-snap lists.
- **Links:** "Donate Now" buttons, campaign cards and footer brand links now go to `/donate` or `/`. Remaining `#` links are pages that were not supplied (blog, stories, author, FAQ), social icons, search/account icons and pagination.
