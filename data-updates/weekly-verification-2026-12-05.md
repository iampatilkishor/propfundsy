# Weekly data verification — Dec 5, 2026 (scheduled run)

## 1. Browser verification batch — SKIPPED
The run was unattended, so Kishor could not be asked to confirm a Chrome batch. No plans were flipped to verified:true. 193 plans are still unverified (59 verified), including this week's new firms.

## 2. News this week (Nov 27 – Dec 5)
Confirmed on an official source:
- **FundedNext**: the Hong Kong SFC added "FundedNext Limited" to its Unlicensed-entities alert list on Dec 3 (sfc.hk/en/alert-list/F). A tag was added. The trust flag was not changed. **Decision for Kishor: should this set trustFlag to "caution"?**

Third-party trackers (propfirm.compare, proptradingvibes.com), unconfirmed. These were logged as dated tags:
- **Apex**: activation fees reportedly rose on Dec 4. EOD Trail is now $149 at all sizes (was $99 in our notes) and Intraday Trail is $115–$155 (was $79). Notes on all 8 plans (all verified:true) now flag the old fee. These plans are the top priority for the next browser batch.
- **TradeDay**: on Nov 27 it reportedly moved from a monthly subscription to a one-time fee with no resets. The 3 monthly plan rows are flagged as likely outdated.
- **Topstep**: the Path-to-Live maximum was reportedly cut from $750K to $250K (Dec 4).
- **Tradeify**: Tradeify 247 is closed to new buyers and replaced by Perps "Limitless" (Dec 1). FX payouts now go through Rise only (Dec 4).
- **BrightFunded**: accounts breached for inactivity can no longer be reactivated (Dec 1).
- **The Trading Pit**: Futures Prime payout caps were cut (Dec 2) and CFD Instant prices were cut about 20% (Dec 4).
- **Blue Guardian**: Instant Starter was discontinued (Dec 3) and the futures payout fee was removed (Dec 4).
- **Maven**: Prediction payouts are now on demand (Dec 4).
- **Legends**: the Apprentice activation fee rose to $99–$149 (Dec 4).
- **Top One Futures**: the Elite Access max loss was raised, Elite Daily reset fees went up, and news trading is now allowed (Dec 4).
- **Goat Funded Futures**: the 3% payout fee was removed (Dec 4) and the 1-Day-Pass payout caps changed (Dec 5).
- **MFF**: Pro allows up to 3 funded accounts, and the buffer can no longer be withdrawn (Dec 4).
- **Industry**: Prop Firm Match named Kathy Lien CEO after affiliate-tracking fallout (Dec 3). Dukascopy launched a live-account prop program (not added).
- **Closures**: no new closures found this week. Seacrest Markets and FundingTicks are listed as closed by trackers, so they were not added.

## 3. New firms (5 firms, 19 plans, all verified:false, review-sourced)
- **hyrotrader**: crypto, filed under forex. Trustpilot 4.1 (273 reviews).
- **breakout**: Kraken-owned crypto firm. Trustpilot 4.6 (1,375 reviews). Only Classic 1-Step prices were available.
- **propr**: crypto perps, BVI, launched 2026. Trustpilot 4.3 (69 reviews).
- **spiceprop**: EUR-priced, converted at ~1.16. Flagged **caution** for a pattern of withdrawal complaints.
- **fff (Funded Futures Family)**: futures. Payment methods and payout cadence are not documented, so "Not yet confirmed" placeholders are used.

Raw batch: data-updates/newfirms-2026-12-05.json

## 4. Validation
`node scripts/validate-data.mjs` → ✓ 87 firms, 252 plans. Changes are uncommitted, stacked on last week's uncommitted edits.
- Prices corrected: 0. Price rows flagged for re-check: 11 (8 Apex, 3 TradeDay).
- Badges flipped to verified: 0.
- Still open from last week: decide whether to remove the closed NexGen listing.
