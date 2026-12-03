# MomShop V2.1.0 — Everyday Experience Update

Based on V2.0.10. Presentation refinement; existing storage engine and transaction handlers retained.

- Single-item sales: searchable photo product picker using the existing filtered native select as its data source. Archived products are excluded for new sales; historical references remain available in edit mode. Results are initially limited to 12 with a load-more action.
- Single-item and untracked sales: quantity stepper, direct numeric input, sticky total and save actions; cart: photo thumbnails and sticky total. Sticky actions return to normal flow on very short viewports.
- Home: primary and secondary sale actions before central wallet; existing quick actions and reports preserved.
- Inventory: in-stock and zero-stock filters; all original action buttons remain visible. Two-column inventory at wider viewport sizes.
- General: date input width fixes, wrapping, modal close color, consistent spacing. No cloud sync or dedicated tablet POS in this release.
- Existing multiple sales photo attachments, archive and restore workflows, wallet and backups retained. IndexedDB version unchanged. Service worker cache v210.

Validation: Node syntax and existing business logic smoke tests passed. Chromium localhost navigation was blocked (ERR_BLOCKED_BY_ADMINISTRATOR), so actual visual layout, touch, sticky scrolling, keyboard interaction and end-to-end IndexedDB persistence remain UAT items. Back up before deployment. Use the same origin and port; do not clear browser site data.

# V2.0.10 — Compact Sales Photo Preview

- Sales form thumbnails: 64 × 64 CSS px, compact wrapping grid with bounded scrolling.
- Remove buttons retain a minimum 44px height. Full-size history gallery and stored images are unchanged.
- No database or business logic changes. Browser/mobile visual testing pending.

# MomShop V2.0.3 — Simplified Mobile UX

Based on V2.0.2. No database schema or storage engine changes.

- Home: daily totals, central wallet and sale/expense actions first; shortcuts side by side; share near daily entries; profit and statistics in an expandable panel.
- Inventory: compact single-column rows, 64px photo, name, price, remaining stock and average cost; all existing action buttons remain visible. Search, category/stock filters, pagination and scroll position are retained after saving an inventory action (subject to available scroll height).
- Settings: expandable sections, with reset under backup/data safety. Existing controls and event handlers retained.
- Cash flow colors and choice chips retained. Service worker cache v203.

Local testing: run `python3 -m http.server 8081 --bind 127.0.0.1` from this directory and open http://localhost:8081. For migration from V1.9, first import a copy of the original backup in V1.9 on the same test origin, then replace the files with this release. Do not clear site data during migration.

Validation: Node syntax and existing business logic smoke tests passed. Chromium navigation was blocked by the environment; visual layout, browser persistence, migration with real data and touch interaction remain to be tested. Back up before production deployment.

# V2.0.2 – Cash-flow Color Hotfix

สีแดงอ่อน: รายจ่าย ถอนเงิน เติมสต๊อกที่ปกติมีเงินจ่าย และยืนยันรับสินค้าเมื่อเลือกบันทึกเงินจ่าย; สีเขียว: การขาย เติมทุน; การตรวจนับและตั้งยอดเดิมไม่ใช่เงินจ่ายโดยอัตโนมัติ. ปรับสีเท่านั้น ไม่เปลี่ยนฐานข้อมูลหรือการคำนวณ.

# MomShop V2.0.1 — Quick Choice Update

Local-first mobile PWA, built from V1.9.0. No build step, framework, backend or CDN. Deploy on HTTPS (GitHub Pages).

## Upgrade / clean start
1. Export a JSON backup from the old app, verify the downloaded file exists, and store it outside the website. Never commit private backups to GitHub.
2. Test on a separate origin (a different host, not just a different folder on the same host: IndexedDB is origin-scoped). Close other MomShop tabs before updating.
3. Replace the app files in the existing repository, including the new `storage.js`. Keep the same URL to migrate existing data. Press Refresh in the PWA.
4. Existing V1.x data migrates to the main shop. V1.9 data preserves the two shops and wallet. The original legacy state is retained unless an explicit reset is performed. Do not downgrade against the upgraded database.
5. If starting over: Settings > ความปลอดภัยของข้อมูล > เริ่มลงข้อมูลใหม่ทั้งหมด. Download the offered backup, verify it exists, type เริ่มใหม่, and confirm. This intentionally deletes all operational data, including the legacy state. Theme and sound preferences remain. Then set opening cash, create products and add the second shop as needed.
6. Check totals, photos, stock and wallet on the actual phone before relying on the new app. Export another JSON after setup.

## Features
- Maximum two shops. Sales, expenses, stock quantity and average cost are per shop. The catalog is shared; reuse an existing product from the other shop. Prices, name, photo and category are shared; stock and low-stock threshold are per shop.
- Central wallet: opening cash, cash from sales, expenses, purchases, deposits/withdrawals, cash count adjustments, inventory valuation and change in capital. Set the real opening cash before recording new purchases. Opening stock already owned should not be charged again; tick the purchase option only for newly purchased stock. Unknown stock/cost prevents a complete capital valuation. All receipts/disbursements are assumed to be cash; no credit/transfer tracking.
- Existing quick sale, non-stock sale, recent names/prices, save and continue, flexible pricing, history, CSV, native sharing and sound feedback retained.
- Light theme by default, manual dark/system options remain. OS-level forced color transformations may still affect display.
- Mobile inventory: responsive cards, readable wrapped text, familiar actions, lazy images, 24 products per batch and debounced search.
- Settings: local export date, storage usage estimate, optional persistent-storage permission, explicit fresh-start reset. Persistent storage is not a substitute for backup.

## Persistence architecture
`momshop-v1` IndexedDB version 2. `state` is the retained legacy store. New stores: `meta`, `shops`, `models`, `inventory`, `entries`, `movements`, `wallet`, `ledger`, `images`. Product model is stored once, inventory keys use shop + model. Photos stored as Blob and deduplicated by SHA-256. Atomic writes update only changed rows (plus revision); concurrent stale windows are rejected. Indexes: shop and shop/date on entries. JSON backups use the compatible version-3 envelope, with images included as data URLs; restore accepts versions 1–3. Migration rejects inconsistent shared model fields rather than silently choosing one. UI still hydrates all rows into memory, compares full snapshots and uses existing render logic. Index-based lazy querying, dedicated thumbnails, full audit log and Cloud Sync are deferred. Wallet stores a cached balance alongside ledger history, not a full double-entry accounting system.

## Test status
Run `node tests/check.cjs` (Node 18+). Tested real source business logic and serialization: legacy migration, two shops, shared model and image deduplication, wallet purchase/sale/reversal, separate stock, valuation. JavaScript syntax checked. Chromium launched but navigation to local test server returned ERR_BLOCKED_BY_ADMINISTRATOR; real browser IndexedDB persistence, UI flows, service worker/offline, import/export and actual phone migration remain unverified. Test before production deployment. No real-device performance benchmark.

## V2.0.1 Quick Choice Update
- Approved selects (pricing, category, inventory status, entry type, theme) become tap-to-select chips when they have 2–6 short options. Long lists, including product selection, remain dropdowns.
- Native select remains the form value source; input/change events preserve existing calculation and filtering.
- Chips wrap, have 44px minimum targets, visible selection, keyboard focus and light/dark colors.
- No database or backup schema changes. Service worker cache bumped to v201.

## V2.0.4 — UI polish hotfix
- Sale actions: 10px gap; green primary and soft-green secondary for Save & Continue.
- Inventory: hide reuse button when no eligible product exists; add search spacing.
- Today/history entries: compact row layout with grouped action buttons, 44px touch targets.
- No storage schema or accounting changes. Cache v204. Browser/mobile visual verification pending.

## V2.0.5 — Compact cart
- Search in-stock products in the active shop, initially eight results, with load more and bounded scroll area.
- Selected items only in cart; quantity +/- and direct input, remove action, available-stock cap. Existing sales being edited include their original quantities in availability.
- Default total follows normal price; manually entered bundle price remains until reset using normal-price button. Date/note collapsed. Existing sale commit and stock logic retained.
- Database schema and storage engine unchanged. Cache v205. Browser/mobile interaction not verified.

## V2.0.6 — Sale photo attachment
- Optional single photo per sale, including inventory, untracked and cart sales. Preview, replace, remove; new/continued/repeated sales start without an attachment.
- Sale photo is independent of product image. Tap thumbnail in transaction list to view full photo. Existing product photo remains the fallback.
- Uses existing local JPEG compression and Blob image store; optional `saleImageId` entry property, no IndexedDB version bump. JSON backup includes `saleImage`. Cache v206.
- Browser/device UAT required, particularly file picker/camera availability, photo persistence and backup restore.

## V2.0.7 — Inventory Cleanup
- Inventory toolbar: ลบหลายรายการ and สินค้าที่ลบ (when applicable). Eligible product cards have a separate trash button. The same searchable modal supports single/multiple selection, select all visible, and explicit confirmation; selection persists while searching.
- Only zero stock or not-yet-counted items may be hidden. No physical deletion: optional `archived` boolean belongs to the shop inventory record, not the shared model. No IndexedDB schema version change. JSON backup retains flag and history.
- Archived items omitted from inventory, quick sale, new sale picker/cart, and low-stock share. Restore from สินค้าที่ลบ; reversing a sale automatically restores visibility if stock becomes positive. Existing history stays editable. Reuse in another shop creates active membership.
- Hiding does not change cash, inventory value or existing unknown-stock valuation warnings. It does not dispose of physical stock. No new dependencies; cache v207.
- Node smoke tests include archive behavior, shop isolation, backup serialization and previous regression tests. Browser/mobile UAT remains unverified. Back up before updating; avoid downgrading to older versions which do not enforce archive visibility.

## V2.0.8 — Multiple sales photos
- Select several files or add photos in successive selections; remove individually. All three sale forms and edit support attachments. Gallery opens from today's/history thumbnail.
- Existing single-photo entry rows hydrate as one-element arrays. New writes use saleImageIds in existing entries store and deduplicated image blobs. No IndexedDB version change. Backups include saleImages. Do not downgrade to older versions after saving new attachments.
- Each photo retains existing JPEG compression (900 px maximum side). No fixed count limit; available device storage is the practical limit. Back up before updating.
- Node regression tests included; browser/mobile file picker and actual IndexedDB roundtrip require UAT.

## V2.0.10 — Archived sale selector hotfix
New single-sale selector excludes archived inventory. Historical edits retain only archived products referenced by that sale. Restoring inventory makes it selectable again. No database changes.
