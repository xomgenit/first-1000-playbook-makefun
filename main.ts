// The First $1,000 Playbook — QuoteRevive for contractors.
// Variants weighed: missed-call text-back (SMS compliance delays delivery),
// review-reply packs (weak willingness to pay), listing rewrites (hard to
// prove ROI fast). Quote follow-up wins: the agent delivers it alone, the
// sample sells it, and payment lands same-day with no platform hold.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = [
  "Day 1, pick one trade in one city—roofers, remodelers or HVAC firms giving free estimates.",
  "Your agent lists 240 from Google Maps/public sites, checks each for a quote form and reviews, and writes a personal opener offering a free sample: 'Send one dead estimate (name removed); in 1 hour I'll return 3 follow-up texts.'",
  "Days 1-3 send 80/day by email, Instagram or contact form; you approve each send.",
  "Expect ~12 replies (5%) and 6 short calls; sell 4 QuoteRevive packs at $300: the agent turns their last 30 unsold estimates into a 7-touch text/email sequence, call script and tracker sheet, delivered in 2 hours, no new software.",
  "Start cost $0 (free agent tier, Gmail, Sheets).",
  "Collect $150 by Zelle/bank transfer before work, $150 on delivery: 4 x $300 = $1,200 lands same-day by day 6, no card fees—still $1,000 if one buyer stalls after the deposit.",
  "Start today: build the 240-firm list.",
].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
