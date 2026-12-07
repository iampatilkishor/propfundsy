# Weekly data verification — Nov 28, 2026 (scheduled run)

## 1. Browser verification batch — SKIPPED
Run was unattended, so Kishor could not be asked to confirm a Chrome batch. No plans were flipped to verified:true. Next batch still pending (140 → 164 unverified plans incl. new firms).

## 2. News this week
- **NexGen ProTrader Funding — CLOSED Oct 1, 2026** (thepropfirmguide.com, thegodfunded.com, propscorer.com). Firm flagged caution, desc/tags marked CLOSED, all 10 plans set verified:false with a "no longer sold" note. **Decision for Kishor: remove the firm/plans or keep as a closed listing.**
- Take Profit Trader (PR Newswire, Nov 23): relaunched as Intraday / Classic / EOD plans ($25K/$50K/$150K), daily payouts from day 1 of PRO, 50% consistency in Test only, 90/10 at PRO+. No prices in release — plan row flagged for re-check.
- Goat Funded (GlobeNewswire, Nov 27): launched Goat Funded Perps; no forex rule change. Tag added.
- Blue Guardian: GUARD30 Black Friday code (tracker, unconfirmed) tag added.
- Other Nov news tags (Topstep 13-country restriction, MFF, Tradeify, FXIFY BLACK35, etc.) were already logged by the daily agent's uncommitted edits.
- Sources: propfirmverifier.com tracker is stale (last updated Jul 18) — no Oct/Nov closures there.

## 3. New firms (8, all verified:false, review-sourced)
tradethepool (US stocks — filed under forex; no stocks category exists), cryptofundtrader (caution), toponetrader (caution), ftmarkets (caution), fundedhive (caution), goatfutures (futures, caution), atmos (caution), firewood (unrated; payout methods/EA policy unpublished).
Raw batch: data-updates/newfirms-2026-11-28.json

## 4. Validation
`node scripts/validate-data.mjs` → ✓ 82 firms, 233 plans. Changes uncommitted.
Prices corrected: 0. Badges flipped to verified: 0 (10 NexGen plans flipped verified→false).
