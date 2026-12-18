# Remaining production work

- Verify administrator editing/publication with the owner's authenticated session.
- Arrange deployment-key custody or owner-controlled deployment before removing the temporary deployment controller. The owner controller is retained.
- Configure reviewed sources for Community Apps; the seed list is intentionally empty.
- Implement native voting, public submission review and developer ownership claims separately.
- Expand manual administration beyond Infrastructure after defining review and categorization rules.

- [x] Load Infrastructure website icons in the browser without manual logo URLs or canister image storage.

- [x] Switch the current site view into administrator mode while retaining the shared logo and account controls.

- [x] Integrate the management sidebar and content into the page layout, matching the store column alignment.

- [x] Add management header breadcrumbs, hide its application launcher and suppress routine verified-status banners.

- [x] Extend the management column divider through the header and remove navigation horizontal rules.

- [x] Refine management sidebar hierarchy, descriptions and navigation icons.

- [x] Add My Dashboard with profile settings, real favorites and browser-local light/dark appearance.

- [x] Refine theme control styling and immediate pointer/keyboard response.

- [x] Align My Dashboard headings with the administrator content column.

- [x] Add 96×96 profile photos with backend bounds and Principal-based gradient fallback.

- [x] Move Newly Indexed into Explore and give Websites a dedicated top-navigation entry.

- [x] Align the profile photo with the launcher icon.

- [x] Make the Quick Explore slash badge clickable.

- [x] Show equal-width app launch and details links and hide the SNS card tag.

- [x] Persist editable account votes by app in the ICP canister.

- [x] Highlight selected votes by text and icon color without a selection frame.

- [x] Rank Featured Projects by upvotes and saves and explain the weights in About.

- [x] Replace the Explore games shelf with a browser-local Recently Viewed shelf.

- [x] Align the desktop app detail cover and content beneath the public navigation.

- [x] Remove the decorative app detail cover and compact the space above the app identity.

- [x] Stop the desktop sidebar divider from crossing the public footer.

- [x] Hide the vertical sidebar divider on the public homepage and default Explore view.

- [x] Show immediate dApp icon and name matches below Quick Explore.

- [x] Enlarge the homepage brand and add periodic synchronized color animation.

- [x] Remove unused public UI patches and the superseded brand animation.
- [x] Unify wordmark size and apply a neutral sidebar background.
- [x] Deploy the 2026-12-15 frontend and restore the original Prepare/Commit permission lists.

- [x] Remove the sidebar edge line while retaining the gray background.

- [x] Simplify section pagination and retain editable page jumps.
- [x] Reduce project card icons to 36 px.
- [x] Add sequential dot-only logo motion with reduced-motion support.

- [x] Remove the search slash badge and use a low-saturation lavender surface.
- [x] Tighten project card corners and padding without shrinking text or actions.

- [x] Hide/reveal public navigation based on scroll direction.
- [x] Remove the bottom Join the Ecosystem promotion.

- [x] Simplify footer branding, navigation groups and responsive spacing.


## 2026-12-16 — Simplified project cards

Project cards now use circular icons, two equal launch/detail actions and a Like / Save footer. Removed the vote summary, percentage bar and downvote/upvote controls and six obsolete card enhancement scripts. Likes reuse the existing positive preference storage (1 / 0), preserving canister compatibility and historical user data; negative preferences are not displayed or included in featured ranking. About now describes Likes 50% / Saves 50%. Local tests: 30 passed; ICP frontend build passed. Browser verification pending.

The public navigation now hides the complete header, including the account/launcher actions and background, while scrolling down. It reveals on upward scroll, returning to the top, keyboard navigation or route changes. Hidden header controls are inert and excluded from accessibility navigation.

The 15-dot brand mark now uses a uniform blue (#2864cf) at rest and a clearly brighter cyan-blue sequential highlight with stronger glow and a small scale increase. Reduced-motion users retain a static blue mark; wordmark color and size do not animate.

Quick Explore now uses a soft blue search pill. The resting border is transparent; hover and keyboard focus reveal a subtle boundary. Dark mode retains the same border behavior.
Browser verification run 49696290533 passed desktop/mobile personal-account, card interaction, navigation and infrastructure checks. The final search color refinement is undergoing the same checks.

Final browser verification: GitHub Actions run 49696518802 passed all 30 unit/model checks, production build and desktop/mobile personal-account/card/navigation/infrastructure browser checks. Deployed the frontend to 6iwiq-eyaaa-aaaaf-qhb4a-cai; certified v2 root, index, CSS and JavaScript checks passed. Temporary Prepare/Commit upload permissions were revoked and original lists restored. Backend and user data were preserved.


## 2026-12-16 — Consistent homepage entry layout

Fixed the mismatch between the legacy root homepage renderer and the Explore page container. Empty URLs, #/ and #/home now canonicalize to #/explore with replaceState, preserving query parameters and avoiding an extra browser-history entry. All entry paths use the same content spacing and active Explore navigation state. Desktop (1440px) and mobile (390px) browser regression checks passed for direct root, #/, #/explore and refresh, including equal section geometry; the existing account/card/theme/navigation checks also passed. All 30 unit/model tests passed and the ICP frontend build passed.

Homepage entry fix deployed to the existing frontend canister. Certified v2 root/index/CSS/JavaScript checks passed, and temporary Prepare/Commit permissions were revoked with original lists restored. Backend and user data were unchanged.


## 2026-12-16 — Sidebar About entry

Replaced the public content footer with a compact About this Store entry in the lower left sidebar. It uses an information icon, short explanatory text and a chevron, links to the existing same-document About route, stays fixed on desktop and flows naturally on mobile. Management and personal workspace modes hide the public entry. About now explains discovery, account features, ranking and listing limitations and retains a small copyright line. Removed footer markup, unused footer styling and the footer year initializer. Validation: all 30 unit/model tests and the ICP frontend build passed; desktop/mobile personal-account and same-document administrator mode browser checks passed, including entry placement, About navigation, no public footer, responsive overflow and workspace visibility.

Deployed the sidebar About entry and footer removal to the existing frontend canister. Certified v2 root/index/CSS/JavaScript checks passed. Live root HTML and the entry bundle match the local build byte-for-byte, with no public footer and the sidebar entry/About content present. Temporary Prepare/Commit permissions were revoked and original lists restored. Backend and user data were preserved.


## 2026-12-16 — Borderless section pagination

Removed the outer gray pagination frame and the separate current-page input frame. The compact control now uses bare chevrons, an editable page number and a muted total; a subtle blue surface appears only on interaction. Kept clamped page entry, disabled boundaries, keyboard focus and 44px coarse-pointer arrow targets. The existing desktop/mobile browser suite passed pagination next/previous, page entry and bounds together with the account/navigation flows. Production frontend build passed. Styling only; no backend or stored-data change.

Deployed the borderless pagination styling to the existing frontend canister. Certified v2 verification passed for root, index, current stylesheet and JavaScript. Temporary upload permissions were revoked and original role lists verified restored. No backend or user-data changes.


## 2026-12-16 — Compact editable page number

Restored a subtle visible border around the current-page number so its editability is clear, without restoring an outer pagination frame. The input is 34px wide and 24px high on desktop, with 28px height for coarse pointers. Existing Enter/change page commits, clamped values, disabled boundaries and keyboard focus are preserved. Desktop/mobile personal browser checks (including manual page entry) and the production frontend build passed. No backend or data changes.


## 2026-12-16 — Five-card discovery rows and adaptive page field

Wide desktop app grids now show five complete cards with narrower gaps; card spacing, typography, border and equal action buttons were refined to match the supplied reference. Discovery shelves paginate five records using one shared size constant, including page counts and manual jumps. Narrow screens retain responsive column counts. Quick Explore is 30px high on desktop and 32px on mobile, with its suggestion panel aligned below it. The compact page field remains 24px high (28px for coarse pointers) and now sizes from its current digit count in ch units, expands immediately while typing, and shrinks after a page change; extreme input width is bounded to prevent overflow. The earlier compact-field release was certified and its temporary upload roles restored before these follow-up changes. Validation: desktop/mobile browser checks passed five records per shelf, one complete five-card row on wide screens, no horizontal overflow, next/previous, changed five-record page bounds, manual entry and dynamic field expansion/shrinkage; existing account/navigation/search flows passed. Production frontend build passed. No backend/data changes.

Deployed the five-card layout, shorter search pill and digit-sized page field to the existing frontend canister. Certified v2 verification passed for root, index, current JavaScript and stylesheet. Temporary Prepare/Commit upload permissions were revoked and original role lists verified restored. Backend and user data were preserved.


## 2026-12-16 — Unified icon-action app cards

Updated the shared application-card renderer across discovery shelves, categories, search and related projects to the new reference: rounded-square icons, identity on the left, icon-only Like/Save controls in the upper-right, two-line descriptions, View details as a lower-left text link and a navy Launch app button on the lower-right. Removed the old bottom social divider and unused tag/cover markup. Icon controls retain accessible names, pressed state, keyboard focus, login requirements and existing authenticated persistence. Removed the obsolete header padding that had reserved room for an absolute favorite button. Five-column wide-screen layout, compact search and adaptive page input remain. Narrow desktop cards use reduced padding so bottom actions stay on one row. Validation: the browser suite passed at 1920, 1440, 1360 and 390px, including readable title space, full launch-button containment, icon placement, like/unlike, save/unsave, routes, five-card rows, pagination and account flows. The scroll-visibility check uses a shorter viewport so compact fixture pages actually scroll. Production build passed. Infrastructure resource cards and backend data formats are preserved.

Deployed the unified icon-action card layout to the existing frontend canister. Certified v2 verification passed for root, index, current stylesheet and JavaScript. Temporary upload permissions were revoked, with original Prepare/Commit role lists restored. Backend and user data were preserved.


## 2026-12-16 — Community star ratings

Added a separate persistent per-app rating aggregate and per-principal 1–5 star choice, public batched reads, authenticated create/update/remove, and self-data deletion cleanup. Ratings do not alter the existing likes/saves Featured Projects formula. The card metadata shows a gold star, actual one-decimal average and account count, with honest Not rated/loading/error states. A keyboard-accessible native dialog supports selecting, changing and removing the caller rating, and prompts anonymous users to sign in. Existing data shapes are unchanged; a new persistent ratings trie is additive. Local pinned backend build and stable-type compatibility passed; 30 unit/model tests and four-width personal browser rating flows passed. Native integration could not bind a socket in this workspace and is being verified in GitHub before any production backend upgrade.

Validation/deployment complete: GitHub workflow 49831157784 passed the pinned previous-to-new backend stable compatibility check, native old-state upgrade/persistence, rating authentication/isolation/update/deduplication/removal/deletion/import protection, all 30 unit/model checks, frontend build and four-width browser flows. Deployed the exact verified CI backend artifact (SHA-256 7b8c9f5ab20fbc5103cc2701777717d0213720a1421ba5eb7973304edeac8a39) with memory preserved. Module hash, controllers, health and catalog count were verified after upgrade. Live public rating reads passed for all 33 published apps, including aggregate bounds and anonymous caller isolation. No production test ratings were seeded. Frontend root/index/JS/CSS certification passed; temporary Prepare/Commit upload permissions were revoked and original lists restored. Existing profiles, favorites, likes and the ranking formula were preserved.


## 2026-12-16 — Public category chip refinement

Removed DAOs from public browsing chips and the category shortcut page through a separate BROWSE_CATS list. Canonical DAO classification, existing records, legacy filters, SNS navigation and submission options remain compatible. Unified app and Infrastructure filter surfaces with the supplied palette: #F1F2F4 / #68717E at rest, #E5E8ED / #485568 on hover and #E8F0FC / #2859A5 when selected, plus dark-theme equivalents. Selected filters retain their selected color on hover. Validation: four-width personal browser checks passed the exact public category labels and existing rating/account/pagination flows; Infrastructure browser checks passed filtering, public states, responsive layouts and administrator create/edit/publish. Production frontend build passed. No backend or stored-data change.

Deployed the DAOs chip removal and filter palette refinement to the existing frontend canister. Certified v2 root/index/JS/CSS checks passed. Temporary Prepare/Commit upload permissions were revoked and original role lists verified restored. Backend and project/user data were preserved.


## 2026-12-16 — Brand-aligned filter state colors

Unified category and resource-filter colors through shared CSS variables. Light states are #F3F4F6 / #667085 at rest, #E9EEF6 / #46566F on hover, and #E7EFFF / #245BC1 selected. Selected hover retains its selected surface; borders stay transparent. Added matching dark-theme tokens, a brand-blue keyboard focus ring and restrained color transitions that respect reduced-motion preferences. Removed the old dark filter override so both components use the same palette without drift. Validation: four-width personal browser checks and Infrastructure browser filtering/responsive/administrator flows passed; production frontend build passed. Category labels, data and backend are unchanged.

Deployed the shared brand filter palette to the existing frontend canister. Certified v2 root/index/JS/CSS checks passed. Temporary upload permissions were revoked and original role lists verified restored. Backend, ratings and project/user data were unchanged.


## 2026-12-16 — Soft social icons and solid rating stars

Refined card heart and bookmark SVG paths with softer rounded contours, thinner 1.5-unit rounded strokes, a lighter neutral gray and slightly more space between controls. Existing selected fills/colors, accessible labels and press state are retained. Card rating stars now have a uniform solid gold fill and no stroke, including the honest unrated display. The separate rating-selection dialog keeps its selection affordances. Validation: the existing four-width browser suite passed layout, like/unlike, save/unsave, rating create/update/remove, pagination and account flows; production frontend build passed. No backend/data changes.

Deployed the soft social icons and solid card-star styling to the existing frontend canister. Certified v2 root/index/JS/CSS checks passed. Temporary upload permissions were revoked and original role lists verified restored. Backend and user data were unchanged.


## 2026-12-16 — Lighter inactive filters and text-only hover

Lightened inactive filter surfaces to #F6F7F9 while retaining readable gray-blue labels. Hover now shares the exact resting background and changes only the label to the selected brand-blue color. Applied the same no-background-change hover behavior in dark mode, with its appropriate light-blue label. Selected surfaces remain unchanged. Category and resource filters share these tokens, and transitions now affect text color only. Validation: four-width personal browser checks, Infrastructure filtering/responsive/administrator flows and production frontend build passed. No backend/data changes.

Deployed the lighter inactive filter surfaces and text-only hover behavior to the existing frontend canister. Certified v2 root/index/JS/CSS checks passed. Temporary upload permissions were revoked and original role lists verified restored. Backend and user data were unchanged.


## 2026-12-16 — Compact reference cards with circular logos

Matched the latest reference structure with a compact white card, 20px corners, faint border/shadow, two-line description and two equal-width 28px pill actions: outlined View details and navy Launch app. App-card logos are circular at 44px normally and 32px on narrow five-column desktops. Narrow cards use tighter identity spacing and type to preserve readable names and complete action buttons. Heart and bookmark controls remain outline-only in default/hover/selected states, with neutral default/hover, pink liked and blue saved colors. Card stars are filled muted gray without strokes, matching the reference metadata; averages/counts remain real. Dark-theme secondary actions are adapted. Validation: four-width browser checks passed responsive logo sizes, title space, full launch-button containment, equal action widths, five-card rows and all existing like/save/rating/account/pagination flows. Optional card captures were visually inspected at phone and narrow-desktop widths. Production build passed. No backend/data changes.

Deployed the compact reference-card layout and circular app logos to the existing frontend canister. Certified v2 root/index/JS/CSS checks passed. Temporary upload permissions were revoked and original role lists verified restored. Backend, ratings and project/user data were unchanged.


## 2026-12-16 — Three-state Soft Blue Pills

Applied the latest supplied filter specification: default #F1F2F4 background / #68717E text, hover #E0EBFC / #3565AC, selected #3565AC / #FFFFFF. Preserved the existing low-height pill geometry, visually borderless surfaces and no shadows. Shared category/resource tokens keep both filter groups aligned; selected hover remains selected. Dark mode uses adapted rest/hover colors with the same solid-blue/white selected state. Gentle color/background transitions respect reduced-motion preferences. Validation: four-width personal browser checks, Infrastructure filtering/responsive/administrator flows and production frontend build passed. No backend/data changes.

Deployed the three-state Soft Blue Pills specification to the existing frontend canister. Certified v2 root/index/JS/CSS checks passed. Temporary upload permissions were revoked and original role lists verified restored. Backend and user data were unchanged.


## 2026-12-16 — Medium black brand wordmark

Set the shared store wordmark and its link to Medium 500, using pure black in light mode with the existing readable light text in dark mode. Preserved font family, desktop/mobile sizes, single-line layout, SVG geometry and sequential dot-color animation across public and workspace routes. Validation: four-width personal browser and in-place administrator-mode checks passed; production build passed. A production-preview inspection confirmed computed weight 500, rgb(0,0,0), nowrap, 20px desktop / 18px phone text, 34px / 30px mark widths, 15 SVG dots and the unchanged catalog-brand-dot-glow animation. No backend/data changes.

Deployed the Medium 500 black light-theme wordmark to the existing frontend canister. Certified v2 root/index/JS/CSS checks passed. Temporary upload permissions were revoked and original role lists verified restored. Backend and user data were unchanged.


## 2026-12-16 — Three-state card action pills

Applied the supplied two-action reference without changing destinations or equal-width geometry. View details uses #F1F2F4 / #68717E by default, #E0EBFC / #3565AC on hover and #D2E2F7 / #2B568E while pressed. Launch app uses #E6ECFA / #3565AC by default, #3565AC / white on hover and #2B568E / white while pressed. Both controls use 500 weight, a 28px minimum height, no visible border/shadow and no transform. Native :active is momentary; selected card social controls and all data logic are preserved. Replaced conflicting previous dark action overrides with scoped dark palette variables. Validation: four-width personal browser checks and production build passed. An independent inspection of the production CSS confirmed all six rendered state colors, 0px borders, no shadows and 28px heights. The extra browser inspection used a workspace temp directory after the environment lacked /tmp. No backend/data changes.

Deployed the three-state app-card action pills to the existing frontend canister. Certified v2 root/index/JS/CSS checks passed. Temporary upload permissions were revoked and original role lists verified restored. Backend and user data were unchanged.


## 2026-12-16 — Matched social icons and card hover

Widened the bookmark outline to match the heart visible width while preserving its 18px canvas, rounded stroke and existing save behavior. App cards now share the Infrastructure 2px lift, soft blue border and shadow on fine-pointer hover, with a dark palette adaptation. Touch remains static and reduced-motion disables movement. Four-width personal browser regression checks and production build passed. Independent browser checks verified the 2px lift, reduced-motion transform removal and touch pointer handling. No backend or data changes.

Deployed matched social icon widths and card hover feedback to the existing frontend canister. Certified v2 root/index/JS/CSS checks passed. Temporary upload roles were revoked and original permissions verified restored. Backend and user data were unchanged.

## 2026-12-16 — Vertical project cards

- [x] Apply the OpenCloud layout across project grids and confirm the two stacked actions, Infrastructure filters, links, Like, Save, rating and responsive layout.

- [x] Publish the stacked cards and verify the certified assets and restored permissions.

## 2026-12-16 — Card action arrows

- [x] Match the two compact card action arrows and verify the existing destinations.

## 2026-12-16 — Infrastructure directory layout

- [x] Align Infrastructure with Explore, remove public resource type chips and verify search, clear and count updates.

## 2026-12-16 — Infrastructure categories

- [x] Add broad Infrastructure categories, combine them with keyword search, and remove the public editor shortcut.

## 2026-12-16 — Public page titles

- [x] Align the four page headings and their browser tab titles, retaining concise navigation labels.

## 2026-12-16 — Navigation and resource toolbar

- [x] Match the Infrastructure reference, add Data and Cloud to the editor, and simplify the top navigation.

## 2026-12-16 — Infrastructure heading and search alignment

- [x] Align the Infrastructure page heading and keep resource search near the filters.

## 2026-12-17 — Mobile store

- [x] Deliver the mobile store and verify navigation, search, Discover, saved apps, ratings and desktop transitions.

## 2026-12-17 — DApp card alignment

- [x] Align DApp card elements with the OpenChat reference and check narrow desktop and phone layouts.

## 2026-12-17 — Personal mobile DApp home

- [x] Add an uncluttered signed-in phone home with saved shortcuts, long-press placement, account switch isolation and store navigation.

## 2026-12-17 — Mobile home pages

- [x] Support edge dragging, new page preview, cancellation, page indicators and removal of empty secondary pages.

## 2026-12-17 — Standalone mobile launcher

- [x] Add standalone launch, installation guidance and a scoped mobile viewer.
- [ ] Verify on physical iOS and Android devices, including standalone sign-in and third-party authentication. Recheck framing policies before expanding the list.

## 2026-12-18 — Infrastructure icons

- [x] Replace missing Infrastructure initials with locally served marks and verify current cards with third-party image requests blocked.

## 2026-12-18 — Full rows on SNS Apps

- [x] Align SNS Apps and related Explore directory page sizes with the grid and clamp obsolete page links.

## 2026-12-18 — SNS app identity and payment classification

- [x] Correct Menese Privacy in SNS cards, Finance filters and app details. Apply the same rule to subsequent crawler imports.

## 2026-12-18 — Four SNS rows per wide page

- [x] Increase the five-column SNS page from three to four rows.

## 2026-12-18 — App card corners

- [x] Soften card rounding and change paired pill actions to slightly rounded rectangles.

## 2026-12-18 — Infrastructure icon discovery

- [x] Restore MULTI/DEX and Caffeine.AI marks and support alternative favicon formats for new resources.
