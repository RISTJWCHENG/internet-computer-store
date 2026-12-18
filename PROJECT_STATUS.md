# Internet Computer Store — current status

## Production

- Frontend: 6iwiq-eyaaa-aaaaf-qhb4a-cai.
- Backend: ufzkd-paaaa-aaaab-ahcqq-cai.
- Persistent state contains the catalog, per-caller profiles/favorites and administrator/importer roles.
- Owner administrator membership is granted; owner controller is retained.
- The current catalog has 29 SNS records; Community Apps is empty.
- GitHub automation contains one daily crawler with manual dispatch.
- Certified v2 frontend responses are required; no raw-domain bypass is used.

## Implementation history

- Earlier prototypes implemented search, classification, ingestion, review and hosting experiments. They were superseded by the current runtime and have now been removed from the current tree.
- 2026-10-27: Responsive administrator UI added; unavailable and read-only states checked at desktop and mobile widths.
- 2026-10-31: Two owner-created ICP canisters deployed. Fresh catalog generated; user isolation, caller permissions, deletion and upgrade persistence verified.
- 2026-10-31: Sign-in request host aligned with the frontend security policy. Owner administrator authorized on the new origin.
- 2026-10-31: Category navigation updated; three former seed entries deleted and the Community Apps section introduced.
- 2026-10-31: Retired brand names removed from current source and paths. Historical Git commits were not rewritten.
- 2026-10-31: Retired hosting implementations, deployment configuration, SQL migrations and obsolete test suites removed. Current eligibility rules moved into the pure crawler validation module.

## Pending verification and work

- Completed: all 20 current regression tests, native backend integration, frontend build, desktop/mobile administrator UI checks and certified mainnet response checks passed (validation run 41163527531).
- Completed: main-branch crawler run 41163616121 prepared and synchronized 29 SNS records using the independent validation module and native importer.
- Verify owner administrator editing/publication in an authenticated owner session.
- Arrange owner-controlled deployment-key custody before removing the temporary deployment controller.
- Add reviewed sources for Community Apps and implement native voting/submission/claim features separately.

The deployed root HTML, entry HTML, JS and CSS match the current build byte-for-byte. The runtime modules and persisted state required no replacement for this source-only cleanup.


## 2026-10-31 — Curated Infrastructure resource UI
Implemented a dedicated Official ICP Resources directory with resource-purpose filters, local search, safe external website/source links, administrator-only add shortcut and distinct loading/error/empty states. Only published manual Infrastructure records are included; individual relationship labels do not imply automatic ownership verification. Resource cards use separate selectors to avoid application voting/card scripts. No production resource records are seeded.
Administrator forms now generate resource IDs and select resource types through existing tags while preserving other tags on edit. Save events refresh the public catalog without rerendering an active editor. Backend schema/code is unchanged. Local 26 regression tests and the frontend build pass; isolated desktop/mobile resource and administrator browser flows plus native tag persistence are validated before cutover. Real owner authentication is not replaced by test fixtures.

Production verification: validation run 41238055102 passed all 26 unit checks, native persistence/upgrade checks, frontend build, isolated desktop/mobile administrator and resource-directory browser checks. The frontend was deployed to the existing canister; certified v2 responses for root, entry HTML, JS and CSS were independently verified. The live public Infrastructure page displays the new directory and its honest empty state, with no administrator shortcut for anonymous visitors. No production resources were seeded and the backend module/state was unchanged.

## 2026-10-31 — Resource card classification
Kept the administrator workspace inside the existing site, per the latest user instruction. Manual Infrastructure records use the resource card renderer across discovery grids, with human-readable purpose labels and #Infrastructure. Reserved resource-type tags are removed from public tags; stored metadata is preserved. Renamed the administrator selector to Resource category. The independent admin entry was withdrawn before any deployment. Unit checks and the frontend build passed; browser validation is pending.

Validation complete: run 41243882690 passed 27 unit checks, frontend build, read-only administrator checks and isolated desktop/mobile create/edit/publish/filter tests. Production frontend deployment passed certified v2 verification for root, HTML, CSS and JS. Live OpenCloud displays Network & data and #Infrastructure, with no internal metadata tag. In-site administrator routing is retained. No backend module or catalog data was changed.

## 2026-10-31 — Automatic Infrastructure website icons
Resource cards derive /favicon.ico from the HTTPS website origin and request it directly in the visitor browser without a referrer. Failed icons reveal the existing initial. Removed the administrator logo URL input; saves send an empty legacy logo field, never a derived URL or image bytes. No backend schema change or data migration. Validation pending.

Validation complete: 28 unit checks and the frontend build passed. GitHub run 41244443916 passed desktop/mobile resource navigation, failed-icon initial fallback and isolated administrator create/edit/publish checks, including absence of the logo URL field and empty legacy logo value. Production deployment passed certified v2 root/HTML/CSS/JS checks. Live OpenCloud loaded https://opencloud.org/favicon.ico successfully. No backend installation or production data migration occurred.

## 2026-10-31 — In-place management mode
The existing #/admin route now switches the site shell into management mode without a new page or tab. It preserves the original logo and account/launcher controls, hides the public navigation, introduction and footer, and expands the administrator workspace. Return-to-store links restore the normal shell. Native backend authorization is unchanged. Validation pending.

Validation complete: 28 regression checks and frontend build passed. Run 41245263785 passed desktop/mobile same-document shell switching, responsive layout, retained logo/account controls, restored public navigation/footer and existing administrator/resource editing browser checks. Production root, HTML, CSS and JS passed certified v2 verification. Live anonymous management mode correctly retains authentication enforcement; clicking the original logo restores the store in the same tab. No owner session was impersonated. Backend state and permissions are unchanged.

## 2026-10-31 — Integrated management columns
Replaced the inset management panel with edge-to-edge page columns: a 308px left navigation aligned with the store sidebar and a white content column. Removed the outer rounded border, shadow, maximum width and surrounding padding. The shared header remains. Tablet/mobile navigation reflows above the content. No backend, access or stored-data changes. Validation pending.

Validation complete: run 41245762757 passed 28 regression checks, build, same-document mode switching, read-only access and isolated desktop/mobile administrator create/edit/publish checks. Geometry assertions verify a borderless, full-width shell at x=0, desktop sidebar width 308px and alignment directly below the shared header. No mobile horizontal overflow. Frontend production deployment passed certified v2 root, HTML, CSS and JS verification. No backend or data changes.

## 2026-10-31 — Management header and status refinement
Management mode hides the existing application launcher, preserving the avatar and store logo. A header breadcrumb follows overview, resources, add and edit panels; its home button returns to the overview. Removed the duplicate content breadcrumb. Healthy writable connection status is hidden; waiting, failures and read-only restrictions remain visible. Save confirmations use a brief accessible toast. Public launcher returns when leaving management. Validation pending.

Validation complete: run 41246977890 passed 28 regression checks, frontend build, desktop/mobile store/admin launcher visibility and same-document routing, header breadcrumb navigation including add/edit and overview return, hidden healthy status, visible read-only status with disabled inputs, and existing resource create/edit/publish checks. Production root, HTML, CSS and JS passed certified v2 verification. Backend permissions and production records were unchanged.

## 2026-10-31 — Continuous management divider
Extended the desktop column divider from viewport top to bottom, including the shared header. Removed the header horizontal border and mobile breadcrumb/navigation separators; removed the duplicate sidebar edge. Single-column mobile layout has no vertical divider. Styling only; backend and data unchanged. Validation pending.

Validation complete: run 41247588403 passed the existing unit/build and desktop/mobile browser suites, including full-height desktop divider coordinates, hidden mobile divider, zero header bottom border and administrator editing/status checks. Production root, HTML, CSS and JS passed certified v2 verification. Styling only; data and permissions unchanged.

## 2026-10-31 — Management sidebar clarity
Refined sidebar hierarchy with an Administration eyebrow, Store management title and specific directory-curation description. Navigation uses consistent outlined SVG icons, readable labels and short task descriptions; active state and keyboard focus remain clear. The lower publishing note is concise and links to the public directory. Mobile navigation stays compact. Explicit accessible labels preserve the existing navigation contract. Validation pending.

Validation complete: run 41248222194 passed the build, 28 existing regression checks and desktop/mobile browser checks for sidebar navigation, same-document mode switching, layout/no overflow, breadcrumb/status behavior and isolated resource create/edit/publish. Production root, HTML, CSS and JS passed certified v2 verification. Backend code, permissions and stored data are unchanged.

## 2026-10-31 — Personal dashboard and appearance
Replaced the account-menu My Profile entry with an icon-free My Dashboard link and added Light/Dark background controls below the administrator entry (or personal entry for non-admins). Theme choice is local to the browser. Added same-document personal overview, favorites and Profile Settings using the existing shared workspace shell. Overview uses actual profile/favorite load states, not fabricated activity. Favorites support opening/removing/retrying; existing profile editing, identity copy and self-data deletion remain available. Existing #/profile links open Profile Settings. The native backend and stored formats are unchanged. Added isolated browser coverage for both accounts and failure paths. Validation pending.

Validation complete: final run 41249353235 passed 28 existing unit checks, build and all four browser suites. Isolated actual-menu/personal UI checks covered icon-free My Dashboard, admin visibility by account, Light/Dark persistence and label contrast, profile saving with expected account, favorites removal, logout, account switching without stale data, failed loads and mobile overflow. Existing administrator/status/breadcrumb/resource workflows also passed. Production root, HTML, CSS and JS passed certified v2 verification. No backend schema/module change or production user-data migration occurred; owner authentication was not impersonated.

## 2026-10-31 — Theme switch refinement
Replaced separate swatch buttons with a compact sun/moon segmented control and a shared moving selection surface. Increased target height to 36px, kept keyboard focus/pressed semantics, and applied changes on primary pointer-down with click fallback for keyboard activation. DOM state updates precede preference persistence; repeated activation of the same theme does not rewrite storage. Reduced-motion support is preserved. Validation pending.

Validation complete: run 41250129874 passed unit/build and all four browser suites. The personal browser check verifies theme/pressed state changes immediately after mouse-down, before mouse-up, keyboard Enter activation, reload persistence and existing account/profile/favorites behavior at desktop/mobile sizes. Production root, HTML, CSS and JS passed certified v2 verification. No backend/data changes.

## 2026-11-01 — Align personal workspace headings
The personal content column used a section element and inherited the public section margin-top:64px, unlike the administrator div column. Reset margin on direct workspace content columns and standardized personal heading spacing. Existing desktop/mobile browser coverage now checks overview, favorites and profile heading coordinates against column padding. Backend and data unchanged. Validation pending.

Validation complete: run 41252074319 passed unit/build and all four browser suites. Personal overview, favorites and profile heading geometry matches the content column padding at desktop and phone sizes; the inherited 64px section margin is absent. Existing theme, identity, favorites and administrator flows passed. Production root, HTML, CSS and JS passed certified v2 verification. No backend/data changes.

## 2026-11-01 — Profile photo and deterministic gradient avatars
Added browser-side center-crop and JPEG compression to exactly 96×96, with a 16KiB encoded-image bound and JPEG/PNG/WebP input support. Reused the existing profile avatar Text field for the small JPEG data URL; no stable data shape or candid change. The backend validates base64, JPEG markers, dimensions and byte limit. Legacy short avatar values remain readable but render as Principal-derived stable gradients. Profile previews, signed-in header and menu use the same avatar renderer; photo removal is saved through the existing authenticated profile flow. Added cross-account/frontend and previous-module upgrade tests. Local unit checks and frontend/backend builds pass; local PocketIC could not bind its socket in this environment, so native integration runs in isolated CI. Initial compiler comparison spacing was corrected before the successful build. Production upgrade is pending compatibility and CI checks.

Validation complete: run 41253784373 passed 30 unit checks, stable-type compatibility with the previous module, old-to-new native upgrade/persistence and all four browser suites. Checks include authenticated 96×96 image storage, rejection of malformed/oversized/wrong-dimension images, account isolation, photo removal, gradient stability and actual browser PNG crop/compression. Mainnet backend upgrade preserved memory; module hash, both controllers, health and public catalog count (30) were verified. Frontend root, HTML, CSS and JS passed certified v2 verification. No production test-user photos or data were seeded. Existing user-data formats and records were preserved.

## 2026-11-01 — Explore discovery and Websites navigation
Moved Newly Indexed out of the top navigation into the Explore section immediately after Featured Projects, replacing the duplicate Recently Discovered section. Websites now follows Community Apps in top navigation and is removed from app-category chips. Preserved the canonical Websites category and submission option. Added a dedicated personal sites/portfolios directory view with pagination, honest empty state and exclusive navigation highlighting. Existing browser coverage checks section order, filtering and empty data at desktop/phone widths. Validation pending.

## 2026-11-09 — Public header alignment
Desktop public branding and the first navigation row use a shared vertical center. Mobile stacking and workspace header overrides remain in place. Includes the previously prepared Explore/Websites navigation changes.

Local tests and the frontend build passed. The deployed frontend passed certified asset verification. Live desktop browser measurement confirms logo and navigation centers both at 39px; the new Websites entry and Newly Indexed section are present. The backend module was unchanged.

## 2026-11-09 — Account icon alignment
Use a flex wrapper for the avatar to eliminate the inline baseline gap and align its visual center with the launcher. The account menu still anchors to that wrapper.

Validation: 30 unit checks, frontend build and all browser suites passed in run 42637977574, including desktop/mobile profile-photo and launcher center alignment. Production frontend certification passed; backend was unchanged.

## 2026-11-10 — Quick Explore shortcut button
The slash badge is now an accessible button that focuses the existing search input without submitting. The keyboard shortcut remains active outside editable elements when search is visible.

Validation: 30 unit checks and the frontend build passed. Production frontend certification passed; the backend was unchanged.

## 2026-11-10 — App card actions
Hide the SNS source tag on app cards and keep Launch application and View App Details in an equal-width two-column action row above votes. Legacy card enhancers no longer remove or move these actions.

Validation: 30 unit checks and browser run 42830034402 passed, including equal action widths, URLs and SNS tag removal. Frontend certification passed; backend unchanged.

## 2026-11-10 — ICP application voting
Authenticated principals can set, replace or clear one vote per published application. Persistent per-app ballot buckets hold counts and principal choices separately from crawler metadata. Public reads return counts and the caller’s own choice only. Self-data deletion also clears the caller’s votes. Cards show authoritative counts and the selected choice. Local build, 30 unit tests and Motoko stable compatibility passed.

Validation: workflow 42832016524 passed previous-module upgrade, persistent vote storage, crawler isolation and browser voting. The production upgrade preserved memory, controllers, health and catalog count (30). Live public vote queries and frontend asset certification passed.

## 2026-11-10 — Vote selection styling
Show red/green vote labels and icons for signed-in users, with a brighter selected color and heavier text. Remove the selection border and fill while preserving keyboard focus.

Validation: workflow 42833259343 passed desktop and mobile checks for selected label/icon color, transparent background and no mouse-click outline. Production frontend certification passed.
- 2026-11-10: About describes the equal weights of community upvotes and saves. Featured Projects uses the ordered list from the ICP backend.
- 2026-11-10: Explore shows Recently Viewed in place of Discover ICP Games. It keeps up to 12 distinct published app detail visits in the current browser, newest first, and hides the section when there are none.
- 2026-11-10: App detail content starts directly below desktop navigation, aligned to the Explore text. The mobile layout retains its existing spacing.
- 2026-11-10: Removed the decorative cover from app detail pages. The app identity and actions now start directly below the navigation.
- 2026-11-10: The public desktop sidebar divider no longer appears over the full-width footer.
- 2026-11-10: The public homepage and unfiltered Explore view omit the desktop sidebar divider. Other views retain their existing separation.
- 2026-11-10: Quick Explore shows up to six matching published dApps with their icons below the sidebar search field. Selecting a result opens its details; Enter opens the full search results.
- 2026-11-10: The homepage and default Explore view use a larger wordmark and icon, with two seconds of synchronized color changes every five seconds. Reduced motion disables the effect.

## 2026-12-15 — Sidebar and source cleanup

- Use a static wordmark with consistent sizing across public and account routes.
- Give the sidebar a neutral gray background, with a dark-theme equivalent.
- Remove nine unreferenced public patch scripts; keep scripts loaded by the current entry point.
- This revision requires frontend deployment; no canister data or Git history is removed.

Validation: workflow 49634609068 passed all 30 unit tests, frontend build and four desktop/mobile browser suites. The review was merged into main. Frontend deployment is pending explicit Prepare/Commit authorization; the first upload was rejected before a batch was created. Controllers are now accessible for both canisters. No backend module or user data was changed.

## Production memory inspection — 2026-12-15

The backend reports 201,757,026 bytes total: 201,326,592 bytes Wasm memory and 410,431 bytes installed binary, with 0 bytes stable memory. Runtime uses incremental GC. There are 33 published projects. These figures do not represent 201 MB of obsolete source files. No reinstall, data purge, forced GC or backend upgrade was performed.

## 2026-12-15 — Production deployment completed

- Published the static, consistently sized wordmark and gray sidebar to the existing frontend canister.
- Removed the nine unused public patch scripts and obsolete compiled frontend bundles from production.
- Verified certified v2 responses for the root, HTML, JavaScript and CSS.
- Temporary Prepare/Commit permissions were granted with explicit user approval, then revoked. Permission lists match their pre-deployment values.
- The backend module, catalog and personal data were not replaced or cleared. Earlier pending-deployment notes above are superseded by this completion record.

## 2026-12-15 — Borderless sidebar

Removed the public and account-mode vertical divider, sidebar right borders and their obsolete dark-theme override. The gray sidebar background is preserved.

## 2026-12-15 — Compact cards, pagination and logo motion

- Project card icons are 36 px; detail-page and Quick Explore icon sizes remain appropriate to their contexts.
- Section pagination uses a single SVG chevron on each side, editable current page, total pages, native disabled states and keyboard focus preservation.
- The original infinity-dot logo is rendered as 15 vector dots with sequential brightness animation. Wordmark text is static. Reduced-motion mode leaves the logo static.

Quick Explore now uses a muted lavender surface with a subtle focus ring and no slash badge. Project card frames use 12 px corners and 14 px padding. Search suggestions, Enter submission and the keyboard shortcut remain available.

The public navigation hides after deliberate downward scrolling and reappears on upward scrolling, keyboard navigation, route changes and near the page top. The Join the Ecosystem section was removed from Explore; the main Submit Project entry remains.

Validation: workflow 49639503404 passed the current UI release at desktop and mobile widths, including scroll-direction navigation, pagination and card dimensions. No backend code or user-data schema changes are part of this release.

Production deployment completed for this UI release. Certified v2 verification passed for root, index, CSS and JS. Both temporary upload permissions were revoked and the prior permission lists verified unchanged. The production backend remains healthy with 33 published projects; user data and backend code were preserved.

## 2026-12-16 — Footer refinement

The public footer uses a single linked wordmark, a concise description, Discover links matching current navigation, and a Store group for About and Submit Project. Desktop footer content aligns with the main content column; mobile uses a full-width brand row and two link groups. Copyright year updates automatically.

The refined footer is deployed on the existing frontend canister. Workflow 49686115950 and production certification checks passed. Temporary upload permissions have been restored to their original state; no backend data or code was changed.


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

All public project grids now use a shared vertical card, including Infrastructure, search, shelves and related projects. At 304px width the card is 264px high, with a circular logo and social controls above the title, category, rating, two lines of copy, and stacked 270 × 28px actions. The grid retains five desktop columns. Resource attribution is available from View details.

Published to the frontend canister; certified HTML, JavaScript and CSS responses verified.

## 2026-12-16 — Card action arrows

Shared card actions now show a right chevron for details and a diagonal arrow for external launches.

## 2026-12-16 — Infrastructure directory layout

Infrastructure shares the Explore heading, section spacing and project grid. The original description and live resource search remain. The search pill uses the Quick Explore palette at 32px on desktop and 36px on phones.

## 2026-12-16 — Infrastructure categories

Infrastructure now offers All resources, Network & Data, Developer Tools and Apps & Services below search. Public filters use existing resource metadata; the resource editor is available only through the dashboard UI.

## 2026-12-16 — Public page titles

SNS, Community Apps and Websites use the Explore the Internet Computer naming pattern. Submit Project uses the full Internet Computer Ecosystem name.

## 2026-12-16 — Navigation and resource toolbar

Public navigation now reads All Apps, Infrastructure, SNS Apps, Community Apps, Websites and Submit App. About remains in the sidebar. Infrastructure uses a compact heading, six filter pills, a right-aligned search field and a live count below.

## 2026-12-16 — Infrastructure heading and search alignment

The Infrastructure heading follows the Explore naming and typography. Search now sits next to the category pills and wraps below them on narrow screens.

## 2026-12-17 — Mobile store

At widths up to 700px, public pages use a mobile store header, search, five bottom destinations and a Discover drawer. The home view includes a navy hero, ranked rows, new app tiles, category links and Spotlight cards resolved from published slugs. Desktop, profile and admin views retain their existing layouts.

## 2026-12-17 — DApp card alignment

Standard DApp cards place the identity beside the round logo, social controls at top right, and equal actions in one row. Mobile lists and horizontal discovery shelves reuse the shared card; Spotlight retains its editorial design.

## 2026-12-17 — Personal mobile DApp home

On phones, the default store URL opens the DApp home for authenticated users and Explore for guests. Saved apps launch from a four-column grid. The lower-right account menu opens Explore IC Apps Store, with My DApp Home available from the store. Positions persist per account in local browser storage.

## 2026-12-17 — Mobile home pages

Signed-in mobile home now supports swipeable pages with four columns and six rows. Holding a dragged shortcut near either edge for 480 ms turns one page. Only populated secondary pages persist; a single page has no page controls.

## 2026-12-17 — Standalone mobile launcher

The mobile launcher supports standalone installation. Reviewed landing pages for ICP Status, Cecil DAO and Nuance open in a sandboxed viewer with an original-site link and a return button. Other sites continue to use normal links.

## 2026-12-18 — Infrastructure icons

The ten published Infrastructure entries now use six local icon assets selected by exact HTTPS origin. Unmapped resources still try the origin favicon and display a network symbol on failure. The project logo field remains unused for Infrastructure.

## 2026-12-18 — Full rows on SNS Apps

Paginated Explore directories use 15 results at the five-column breakpoint and 12 on smaller grids. Final pages show only remaining records.

## 2026-12-18 — SNS app identity and payment classification

Only manually curated infrastructure resources use bundled marks and resource metadata. SNS projects retain their own logos. Shielded ledger payments are categorized as DeFi when generic infrastructure wording would otherwise win.

## 2026-12-18 — Four SNS rows per wide page

At 1360px and wider, SNS Apps now shows four rows of five per page. Other directories and smaller layouts retain their previous page sizes.

## 2026-12-18 — App card corners

Shared app cards now use 16px corners and 6px corners on both bottom actions. Button height remains 28px.

## 2026-12-18 — Infrastructure icon discovery

All 13 current Infrastructure cards resolve to bundled icons. Other HTTPS origins try ICO, SVG, PNG and Apple touch icons in sequence before the generic network symbol.
