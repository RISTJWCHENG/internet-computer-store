# Development log

## Earlier prototypes

The project initially explored directory discovery, classification, ingestion,
search, review and multiple hosting prototypes. Neutral code names and shared
public branding were introduced. These experiments were later superseded; their
retired deployment implementations and instructions are no longer maintained in
the current source tree. Historical commits retain the detailed development log.

## 2026-10-27 — Administrator interface

Added the responsive administrator workspace with overview, filtering, editor,
unavailable-state counts and locked writes. Desktop and 390px layout checks
passed. Real authenticated owner editing remained a separate verification step.

## 2026-10-31 — Native production runtime

Deployed owner-created frontend and backend canisters. Persistent caller-based
profiles, favorites, deletion and role authorization were added. Fresh public
catalog records were generated; GitHub became the daily discovery runner and
screened-text store. Module hashes, retained controllers and certified frontend
responses were verified. Backend tests covered isolation and upgrade persistence.

## 2026-10-31 — Authentication and catalog maintenance

Set the explicit IC API host for identity delegation requests, preserving the
frontend security policy. Authorized the owner administrator. Updated category
navigation, deleted three former seed entries and introduced Community Apps.
The remaining 29 SNS records were preserved through upgrades. Renamed provider-
specific application discovery to neutral reviewed community provenance.

## 2026-10-31 — Source cleanup

Removed retired brand names from source, filenames, configuration and docs.
The previous complete suite passed 251 tests before its obsolete prototype
implementations were removed. The source audit covered 221 files with no retired
brand matches. These historical counts are not the size of the current suite.

Removed obsolete platform backends, upload/provisioning tools, migrations,
preview hosting and custom administrator proof/verifier code. Moved the eligibility
rules still used by production into `crawler/validation.mjs`; retained their safety
and provenance checks. Renamed frontend catalog adapters and centralized the two
neutral browser-local storage prefixes. Production backend state is unchanged.
Validation of the reduced active tree is recorded after its checks complete.

Validation run 41163527531 passed the 20 active regression tests, native backend integration, frontend build, desktop/mobile administrator UI checks and mainnet certificate verification. Certified live root/index/JS/CSS bytes exactly match the new build, so no canister reinstall or state mutation was required.

Main-branch crawler run 41163616121 succeeded after deleting the retired implementations. It used the independent eligibility module and native import path, synchronized 29 SNS records, and found no configured community seeds.


## 2026-10-31 — Curated Infrastructure resource UI
Implemented a dedicated Official ICP Resources directory with resource-purpose filters, local search, safe external website/source links, administrator-only add shortcut and distinct loading/error/empty states. Only published manual Infrastructure records are included; individual relationship labels do not imply automatic ownership verification. Resource cards use separate selectors to avoid application voting/card scripts. No production resource records are seeded.
Administrator forms now generate resource IDs and select resource types through existing tags while preserving other tags on edit. Save events refresh the public catalog without rerendering an active editor. Backend schema/code is unchanged. Local 26 regression tests and the frontend build pass; isolated desktop/mobile resource and administrator browser flows plus native tag persistence are validated before cutover. Real owner authentication is not replaced by test fixtures.

Initial cloud UI validation 41237543697 passed unit/backend checks but exposed an ambiguous accessible name on the new resource-type select. Added explicit accessible names for resource type, relationship and status. Also reset the editor when its Add a resource navigation is used, preventing an existing ID from being reused for a new entry. Browser tests cover that reset.

The next UI run passed native tests, read-only admin checks and public directory interactions, then detected decorative sidebar symbols in exact accessible button names. Marked those symbols aria-hidden so resource navigation has clear accessible names. Isolated create/publish assertions had passed before that navigation step.

Run 41237905280 reached the administrator create/edit checks and caught a real reset issue: hidden input values reflect their default value, so a normal form reset retained the edited ID. Reset now explicitly clears that hidden ID before a new resource can be created. No production records were used by these tests.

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

Initial layout run 41245674841 passed mode switching and read-only checks. The integrated geometry check expected 72px but the shared header also has a 1px bottom border. Updated the assertion to compare sidebar placement to the actual header bottom, preserving the intended flush alignment.

Validation complete: run 41245762757 passed 28 regression checks, build, same-document mode switching, read-only access and isolated desktop/mobile administrator create/edit/publish checks. Geometry assertions verify a borderless, full-width shell at x=0, desktop sidebar width 308px and alignment directly below the shared header. No mobile horizontal overflow. Frontend production deployment passed certified v2 root, HTML, CSS and JS verification. No backend or data changes.

## 2026-10-31 — Management header and status refinement
Management mode hides the existing application launcher, preserving the avatar and store logo. A header breadcrumb follows overview, resources, add and edit panels; its home button returns to the overview. Removed the duplicate content breadcrumb. Healthy writable connection status is hidden; waiting, failures and read-only restrictions remain visible. Save confirmations use a brief accessible toast. Public launcher returns when leaving management. Validation pending.

Initial header run 41246834034 passed store-shell switching, launcher visibility, breadcrumbs, create/edit/publish and status hiding. The new read-only test used Playwright isDisabled on a fieldset, which does not represent input disabled semantics. Replaced it with checks of the actual name input and fieldset disabled property. Production read-only behavior was unchanged.

Validation complete: run 41246977890 passed 28 regression checks, frontend build, desktop/mobile store/admin launcher visibility and same-document routing, header breadcrumb navigation including add/edit and overview return, hidden healthy status, visible read-only status with disabled inputs, and existing resource create/edit/publish checks. Production root, HTML, CSS and JS passed certified v2 verification. Backend permissions and production records were unchanged.

## 2026-10-31 — Continuous management divider
Extended the desktop column divider from viewport top to bottom, including the shared header. Removed the header horizontal border and mobile breadcrumb/navigation separators; removed the duplicate sidebar edge. Single-column mobile layout has no vertical divider. Styling only; backend and data unchanged. Validation pending.

Validation complete: run 41247588403 passed the existing unit/build and desktop/mobile browser suites, including full-height desktop divider coordinates, hidden mobile divider, zero header bottom border and administrator editing/status checks. Production root, HTML, CSS and JS passed certified v2 verification. Styling only; data and permissions unchanged.

## 2026-10-31 — Management sidebar clarity
Refined sidebar hierarchy with an Administration eyebrow, Store management title and specific directory-curation description. Navigation uses consistent outlined SVG icons, readable labels and short task descriptions; active state and keyboard focus remain clear. The lower publishing note is concise and links to the public directory. Mobile navigation stays compact. Explicit accessible labels preserve the existing navigation contract. Validation pending.

Validation complete: run 41248222194 passed the build, 28 existing regression checks and desktop/mobile browser checks for sidebar navigation, same-document mode switching, layout/no overflow, breadcrumb/status behavior and isolated resource create/edit/publish. Production root, HTML, CSS and JS passed certified v2 verification. Backend code, permissions and stored data are unchanged.

## 2026-10-31 — Personal dashboard and appearance
Replaced the account-menu My Profile entry with an icon-free My Dashboard link and added Light/Dark background controls below the administrator entry (or personal entry for non-admins). Theme choice is local to the browser. Added same-document personal overview, favorites and Profile Settings using the existing shared workspace shell. Overview uses actual profile/favorite load states, not fabricated activity. Favorites support opening/removing/retrying; existing profile editing, identity copy and self-data deletion remain available. Existing #/profile links open Profile Settings. The native backend and stored formats are unchanged. Added isolated browser coverage for both accounts and failure paths. Validation pending.

Final theme review adjusted explicit form/favorite label colors for dark backgrounds and normalized appearance button typography. Added a dark profile-label assertion. Also ignored detached administrator roots so a late access response cannot overwrite personal dashboard breadcrumbs after navigation.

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

## 2026-11-10 — Featured ranking and About

- Added About as the last public navigation link. Its circular chart shows 50% upvotes and 50% saves.
- The ICP backend ranks published projects by equal weights after normalizing each count to its highest value in the catalog. A save counts once per account per project; downvotes do not enter the score.
- The public query returns project IDs only. Existing votes and favorites are read in place, so the upgrade needs no data migration.

Validation: `npm test` passed all 30 tests and `npm run build:icp` succeeded. GitHub workflow 42835432240 passed the previous-module upgrade test and four browser suites, including About and Featured Projects at desktop and mobile widths. The production backend preserved its controllers and catalog count. The live ranking returned exactly the 30 published project IDs.

Production deployment completed. Certified v2 verification passed for the frontend root, index, JavaScript and stylesheet. The temporary review branch was removed.

## 2026-11-10 — Recently Viewed on Explore

- Replaced the Discover ICP Games shelf with recently visited app details. Opening an app again moves it to the front. Records stay in browser storage and are matched against the current published catalog.
- `npm test` passed 30 tests. `npm run build:icp` succeeded. No backend changes are required.

GitHub workflow 42837287848 passed Chromium checks at desktop and mobile widths for empty history, visit order, deduplication and reload persistence. The frontend was deployed and its certified root, HTML, JS and CSS responses verified. The temporary review branch was removed.

## 2026-11-10 — App detail spacing

- Removed the redundant 64 px desktop mast spacer on app detail pages. The 12 px content inset and the existing left alignment are preserved; the mobile mast keeps its normal flow.
- `npm test` passed 30 tests. `npm run build:icp` succeeded. GitHub workflow 42844430559 passed Chromium regression checks at desktop and mobile widths.
- Production frontend certification passed. On the live ICPSwap detail page, the cover and title both moved up 64 px, with 14 px between the desktop navigation and cover. The temporary review branch was removed.

## 2026-11-10 — Remove the app detail cover

- Removed the decorative gradient and the margin it added before the app identity. The detail route keeps the desktop mast collapsed and uses a 20 px top inset.
- `npm test` passed 30 tests and `npm run build:icp` succeeded. The change is frontend only.
- GitHub workflow 42846886231 passed the desktop and mobile Chromium regression checks. Production asset certification passed. The live ICPSwap page starts with the app title and launch action, 22 px below the desktop navigation, with no cover. The temporary review branch was removed.

## 2026-11-10 — Footer divider

- Raised the opaque public footer above the fixed desktop divider. The line stays visible beside the content and disappears at the footer boundary.
- `npm test` passed 30 tests and `npm run build:icp` succeeded.
- GitHub workflow 42848488004 passed browser regression checks. Production asset certification passed. The live footer has an opaque background and is stacked above the divider. The temporary review branch was removed.

## 2026-11-10 — Homepage divider

- Hid the vertical divider on the public homepage and unfiltered Explore view. The sidebar and content keep their existing positions; other routes keep the divider.
- `npm test` passed 30 tests. `npm run build:icp` succeeded.
- GitHub workflow 42850705707 passed browser regression checks. Production asset certification passed. Live browser inspection confirmed the divider is hidden on Explore and remains visible on app details. The temporary review branch was removed.

## 2026-11-10 — Quick Explore results

- Quick Explore filters the loaded published catalog while the visitor types and displays up to six clickable app icons and names below the field. A missing logo falls back to the app initial. Escape clears the panel and Enter opens full search.
- `npm test` passed 30 tests and `npm run build:icp` succeeded.
- GitHub workflow 42853139745 passed desktop and mobile Chromium checks for icon results, their position below the field, empty matches, Escape, detail navigation and Enter submission. Production certification passed for the updated HTML, JavaScript and stylesheet. The temporary review branch was removed.

## 2026-11-10 — Homepage brand colors

- Enlarged the store name and logo on the homepage and default Explore view, preserving alignment with the desktop navigation.
- Both parts animate for the first two seconds of each five-second cycle after a five-second delay. The effect respects reduced motion and provides separate colors for dark mode.
- `npm test` passed 30 tests. `npm run build:icp` succeeded.
- GitHub workflow 42854332029 passed desktop and mobile browser regression checks, including desktop brand and navigation alignment. Production asset certification passed. The temporary review branch was removed.

## 2026-12-15 — Static brand and gray sidebar

Removed the homepage-only color animation and unified the wordmark across routes. Added a gray sidebar surface for light and dark themes. Removed nine public scripts with no current entry-point or test references. Active launcher, voting and card scripts remain. The local dependency-free checks passed 18 cases; the launcher test could not load because workspace dependencies were removed during maintenance. Full validation runs in GitHub Actions. Existing deployment receipts describe the previous production version, not this change.

Follow-up validation: restored dependencies and passed all 30 local tests and the frontend build. Workflow 49634609068 passed all four browser suites after pinning Ubuntu 24.04 and resolving account-mode wordmark specificity. Controller access was restored with a new signing identity. Asset deployment failed at create_batch with missing Prepare permission; no content batch was committed. Automatic approval review rejected adding persistent Prepare/Commit roles without explicit user permission. The published frontend remains the previous version.

Memory diagnosis: backend total 201,757,026 bytes, Wasm memory 201,326,592, binary 410,431, stable memory 0. Privileged Motoko runtime reports incremental GC and heapSize 148,871,480 bytes; these allocated/runtime figures are not a count of retained app records. The public catalog contains 33 published entries. No private profile data was exported and no backend state was deleted.

## 2026-12-15 — Approved frontend deployment and permission restoration

The owner explicitly approved temporary Prepare/Commit upload permissions. The deployment identity was verified as an existing controller, granted only those upload roles, and used to publish the tested build. Certified v2 verification passed for /, /index.html and the current JS/CSS bundles. Both temporary roles were revoked in a finally block; readback confirmed the original permission lists were restored. Existing controllers were not changed. The backend was not upgraded or reinstalled, and personal data was preserved. The frontend deployment receipt was updated.

## 2026-12-15 — Borderless gray sidebar

Removed the fixed divider pseudo-element and obsolete border rules instead of adding another visual override. Updated the existing management-layout check to expect no generated divider. All 30 unit tests and the frontend build passed.

## 2026-12-15 — Compact app icons, section pagination and dot animation

Replaced duplicate section-arrow glyphs/pseudo-elements with a single SVG chevron and shared CSS. Kept category pagination separate, retained clamped page entry and preserved control focus when paging. Card icons now use 36 px; large detail icons remain 64 px. The original logo geometry and colors are represented by 15 SVG circles for subtle sequential brightness; text never animates and reduced-motion visitors receive a static mark. All 30 unit tests and the build passed. Existing browser coverage now also checks card size, page navigation, page clamping and absence of duplicate arrows.

The same UI release removes the visible slash shortcut badge and its unused handler/styles, retains keyboard search, and gives Quick Explore a low-saturation lavender surface with an accessible focus treatment. Card padding and corner radius are reduced to 14 px and 12 px. The control-alignment browser assertion reads both action bounds in one frame after fonts settle, avoiding transient font-loading geometry.

Added a passive, animation-frame-throttled scroll handler with direction thresholds and keyboard accessibility. It hides only the public navigation without moving content and restores it at the top or on route changes. Removed the Join the Ecosystem section from the home renderer.

Validation: workflow 49639503404 passed all 30 unit tests, the production build and four browser suites at desktop/mobile sizes. Checks cover card icon dimensions, single-chevron pagination, page jumps and bounds, scroll-direction navigation visibility, sidebar divider removal, search suggestions, equal-width app actions, account isolation and the administrator/resource flows.

Production certification and asset checks passed. The current frontend contains 16 managed assets and no obsolete scripts or superseded JS/CSS bundles. Backend health and 33 published records were verified. Temporary Prepare/Commit roles were revoked and both role lists matched their original values. The temporary review branch was removed.

## 2026-12-16 — Footer UI

Removed duplicate branding and replaced outdated footer navigation with the current public sections. Added named navigation landmarks, a dynamic copyright year, content-column alignment and responsive link groups. Existing account views continue to hide the public footer. All 30 unit tests passed and the production build succeeded.

Validation: workflow 49686115950 passed all 30 unit tests, the production build and four desktop/mobile browser suites, including footer groups, brand count, copyright year and overflow checks. Production certification passed for root, HTML, CSS and JS. Temporary Prepare/Commit roles were revoked and the prior permission lists verified unchanged.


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

Replaced the separate resource card with the shared project renderer. Kept safe origin-based icons, source links on detail pages, keyboard actions and pointer hover. Verified 30 unit tests, production build, Infrastructure browser checks and the four-width dashboard suite. Inspected the production build using the public OpenCloud record: 304 × 264px at the reference width, 8px action gap and working details link. The preview harness passed through original favicon bytes with a test-only request suffix because Playwright aborts /favicon.ico during routing. No backend changes.

Frontend source cc972c2 deployed. Certified v2 checks passed for /, /index.html and both emitted bundles. Temporary upload permissions were revoked and original role lists verified.

## 2026-12-16 — Card action arrows

Used 10px, current-color SVG icons with rounded strokes. Production build and four-width personal browser checks passed. The OpenCloud preview confirmed stacked 270 × 28px buttons at 304px card width, an 8px gap and a working details route.

Published 0a46187 to the existing frontend. Verified certified HTML and both bundles, then verified restoration of the original upload permissions.

## 2026-12-16 — Infrastructure directory layout

Applied the title Explore the Internet Computer Infrastructure to the page and browser tab. Removed public type controls, extra labels and divider; preserved administrator resource types and detail metadata. Verified heading alignment at 1920, 1440, 1360 and 390px. All 30 unit tests, both browser suites and the production build passed.

Published 8e69565 to the existing frontend. Verified the certified HTML, stylesheet and script, then verified restoration of the original upload permissions.

## 2026-12-16 — Infrastructure categories

Mapped identity, services and other resources into one public services group without changing the saved types. Removed the public editor shortcut and its admin lookup. Verified 31 unit tests, Infrastructure and four-width personal browser suites, and production build. Checked the desktop row, mobile two-column filter layout and empty-group reset against the published catalog.

Published dc6b831 to the existing frontend. Verified certified HTML, stylesheet and script responses and restoration of the original upload permissions.

## 2026-12-16 — Public page titles

Updated public headings, synchronized tab labels and adjusted the Websites browser assertion. Production build and personal browser regression suite passed. Verified all four headings, tab titles and horizontal fit at widths 1920, 1440, 1360 and 390.

Published 71b2661 to the existing frontend. Verified certified HTML, stylesheet and script responses and restoration of the original upload permissions.

## 2026-12-16 — Navigation and resource toolbar

Added distinct Network, Data, Dev Tools, Cloud and Identity & Security filters plus All. Existing resource tags remain intact. Passed 31 unit tests, Infrastructure and personal browser suites and production build. Verified with the live catalog at 1440, 1024, 390 and 320px, including the empty-category reset.

Published 37bf455 to the existing frontend. Verified certified HTML, stylesheet and script responses and restoration of the original upload permissions.

## 2026-12-16 — Infrastructure heading and search alignment

Removed space-between from the resource toolbar and inherited the Explore heading size. Production build and both browser suites passed. Measured a 16px gap and aligned centers at 1024, 1440 and 1920px. Search wraps with a 12px vertical gap and aligned left edge at 320 and 390px. The logo size assertion uses layout dimensions to avoid fractional hover transform rounding.

Published d68ec98 to the existing frontend. Verified certified HTML, stylesheet and script responses and restoration of the original upload permissions.

## 2026-12-17 — Mobile store

Reused catalog, account, Like, Save and rating flows. Implemented eight categories, four sorting options, a touch edge handle and safe-area-aware bottom tabs. Verified 31 unit tests, production build and the responsive personal browser suite. Used isolated account fixtures for writes, checked widths 320/390/430 and desktop layouts, and visually inspected home, Spotlight and Discover using live catalog reads. No backend changes.

Published 6bc6a54 to the existing frontend. Verified certified HTML, stylesheet and script responses and restoration of the original upload permissions.

## 2026-12-17 — DApp card alignment

Moved the identity inside the shared header and paired existing actions. Verified 28px single-line actions at 320, 390, 1360, 1440, 1600 and 1920px. Inspected OpenChat with real catalog content. Personal and Infrastructure browser suites and production build passed. No backend changes.

Published 08943b3 to the existing frontend. Verified certified HTML, stylesheet and script responses and restoration of the original upload permissions.

## 2026-12-17 — Personal mobile DApp home

Wait for session resolution at the mobile root and use existing authenticated favorites and public project links. Hold 420ms to place or swap icons. Defer catalog refresh during dragging. Verified 31 unit tests, production build and responsive browser tests. In Chromium touch emulation with isolated test accounts, checked guest access, empty home, occupied and free drops, tap launch, no accidental launch, in-drag catalog update and profile menu navigation. No backend changes.

Published db55934 to the existing frontend. Verified certified HTML, stylesheet and script responses and restoration of the original upload permissions.

## 2026-12-17 — Mobile home pages

Mapped existing per-account shortcut slots to stable 24-cell pages. Added a one-turn-per-edge guard, swipes and tappable dots. Production build and responsive browser tests passed. Chromium touch emulation with isolated favorites verified edge creation, no repeated turns, nonempty page retention, removal after dragging back, cancellation, swapping, and ordinary tap launch.

Published ac2213f to the existing frontend. Verified certified HTML, stylesheet and script responses and restoration of the original upload permissions.

## 2026-12-17 — Standalone mobile launcher

Generated the standalone manifest from the site configuration. Shared the exact HTTPS origin list with the deployment policy. Tested public landing pages in isolated mobile frames; did not test third-party sign-in. Production build, 31 unit tests, the responsive browser suite and Chromium installability checks passed. Touch emulation verified a 390x844 viewer, no popup, return, drag and paging. The isolated suite exercised standalone and fullscreen paths. External websites can change their framing policy; the original-site link remains available. No backend changes.

Published 8a6e763 to the existing frontend. Verified certified HTML, standalone manifest, icon, stylesheet and script responses and restoration of the original upload permissions.

## 2026-12-18 — Infrastructure icons

Bundled icons from internetcomputer.org/favicon.svg (shared ICP mark for the Dashboard API, Dashboard, JS SDK and CLI), id.ai/favicon.svg, the linked status.internetcomputer.org shortcut icon and the original GitHub, OpenCloud and ICP Ninja favicons. Icons remain part of the frontend; no changes to project records. Chromium decoded all 10 icons at 1880px and 390px with external images blocked. Production build, 32 unit tests, Infrastructure and personal dashboard browser suites passed.

Published 8e811eb to the existing frontend. Verified certified responses for all six bundled marks, HTML, manifest, app icon, stylesheet and script, and verified restoration of original upload permissions.

## 2026-12-18 — Full rows on SNS Apps

The previous 12-item SNS slice left three empty cells even with results on the next page. Switched to 15 at 1360px, kept the smaller layouts divisible by their column counts and synchronized invalid page numbers after the catalog loads. Verified the production build, 32 unit checks and the responsive browser suite (including resize from page three to a two-page layout). Chromium with live catalog data at 1920px showed 5+5+5, 5+5+5 and 2, covering all 32 distinct SNS projects once.

Published 4de1b5e to the existing frontend. Verified certified HTML, assets and restoration of the original upload permissions.

## 2026-12-18 — SNS app identity and payment classification

The original SNS category caused the card to discard its supplied logo and request a non-image favicon. Scoped resource handling by provenance, made the payment rule shared between discovery and old SNS records, and recovered 10px of title space in medium cards. Compared current screened projects: only Menese Privacy changed. Verified live 512px SNS logo, full title at 1920px, Finance filtering at 1920/390, app detail, production build, 34 unit checks and the Infrastructure and personal dashboard suites. Existing stored data remains under scheduled importer control.

Published 182c1c9 to the existing frontend and verified certified HTML and assets. Original upload permissions restored and verified.

## 2026-12-18 — Four SNS rows per wide page

Production build and responsive browser tests passed, including narrowing the grid and returning from an obsolete third page. Verified the live SNS catalog in Chromium at 1920px: 5+5+5+5 and 5+5+2 across two pages, all 32 distinct projects accounted for.

Published be9a022 to the existing frontend and verified certified HTML and assets. Original upload permissions restored and verified.

## 2026-12-18 — App card corners

Changed only the shared card and paired action radii. Production build passed. Verified computed sizes on ICPSwap at 1920, 1360, 390 and 320px with the live catalog. Both buttons measured 28px high at every width, and desktop and mobile captures showed the new corners.

Published 5a836f0 to the existing frontend and verified certified HTML and assets. Original upload permissions restored and verified.

## 2026-12-18 — Infrastructure icon discovery

MULTI/DEX returned HTML for /favicon.ico and advertised /favicon.svg. Included the official SVG, caffeine.ai/favicons/favicon.svg and oisy.com/favicon.ico. Added bounded same-origin fallback for unknown resource icons. Production build, 34 unit checks and the Infrastructure browser suite passed. Verified 13/13 icons at 1920 and 390px using live directory data with external images blocked, and visually checked MULTI/DEX at both widths.

Published 2a2e644 to the existing frontend and verified certified HTML, all nine bundled resource icons, stylesheet and script. Original upload permissions restored and verified.
