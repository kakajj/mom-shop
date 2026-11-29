# MomShop V1.9.0 — Two shops & central wallet

Static HTML/CSS/Vanilla JS, local IndexedDB, no new CDN or backend. Four original tabs, PWA, sound, themes, sales (including non-stock and continuous sale) remain.

## Upgrade
1. On V1.8.6, export a JSON backup and keep it safely outside the phone.
2. Replace all nine files in the same GitHub Pages repository (same URL), then refresh while online. Verify version 1.9.0 under Settings.
3. The existing `momshop-v1` database is preserved. Its `state/main` value migrates to schema 3: one main shop (all old products, entries, stock movements and categories), no wallet until you initialize it. The second shop is optional. This is an envelope format change, not an IndexedDB version change.
4. Verify old stock, daily sales and reports. Backups now include both shops and wallet in version 3. V1.9 accepts old version 1/2 and new version 3 backups; restoring replaces all data. Do not downgrade to an older app against the migrated database; if necessary restore a pre-upgrade backup on the old version in a clean test profile. Old backups omit subsequent transactions.

## Shops
- Use the two buttons below the header; add one shop only. New shop starts empty. Rename the active shop from Settings.
- Inventory, purchases, sales, expenses, stock history and date reports are separate. Share and CSV use the active shop. JSON backup covers everything. No shop deletion or stock transfer in this release.
- In Inventory, choose “ใช้สินค้าเดิมจากอีกร้าน”, select one or more existing items. The same ID and model fields (name, category, image, normal selling price) are reused and changes propagate between copies. Each shop has its own quantity, average cost, warning threshold and stock history. Reused items start at zero; use receive stock to record purchases. Model fields remain duplicated in storage to minimize changes to existing logic; this is not physical database normalization.

## Central wallet
- From Today, tap the wallet and set actual cash on hand across both shops, excluding stock already owned. Existing sales/expenses are NOT applied retroactively. Subsequent additions, deletions and edits to sales/expense records change the wallet by the actual difference, even for backdated entries. All recorded sales are treated as received cash, all recorded expenses as cash paid; no cash/transfer/credit split. If adjusting old records that were already included in the opening cash count, reconcile cash afterwards.
- Receive stock: check paid to record cash out; new product opening stock has a separate optional checkbox for a new paid purchase. Opening stock for old items is not automatically a cash expense. Unknown price cannot create a paid purchase expense; enter the actual cash expense separately if needed. Do not record the same payment twice.
- Example: start cash 1,000, buy 40 items at 20 = 800, cash 200, stock at cost 800, total assets 1,000. Sell 3 for 100, cash 300, stock at cost 740, total 1,040, increase 40 before other costs.
- Add/withdraw capital changes cash but is excluded from capital growth. Reconcile to actual cash via wallet history; unexplained differences affect capital growth. Negative calculated cash is allowed to flag missing entries. Wallet log shows transaction deltas and adjustments.
- Capital growth = cash + known inventory at cost - opening assets - net owner contributions. It is not formal accounting profit, and may differ from sales profit because of stock adjustment, missing records, unrecorded liabilities, etc. If any stock quantity or cost is unknown, total asset/growth is unavailable; if opening assets were incomplete, set a new baseline after all quantities/costs become known. Non-stock items on hand are not included. Existing sales profit report is unchanged.

## Test status
Node syntax checks and isolated actual-function tests passed: migration, purchase, stock separation, independent average cost, shared name, cash 1,000 → 200 → 300, capital growth 40, reversing sales, backup roundtrip. Chromium headless did not complete, so actual UI, migration from a real phone database, share and PWA update require testing before production. Use a separate test URL/browser profile, restore a COPY of the old backup, test the flows, then deploy to the original URL.
