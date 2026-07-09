# London Decides — Build Plan
*Started 2026-07-03. Implements the approved Claude Design output (Design System v2 "Direction B — bold civic poster") against the content package at `C:\Users\sdoll\Documents\Civic\Election 2026 Site`.*

## Stack
- Next.js (App Router), **static export** (`output: "export"`) → deploys anywhere (Vercel; domain londondecides.ca on Porkbun).
- Tailwind v4, tokens in `app/globals.css` `@theme` (from Design System.dc.html).
- Fonts via `next/font/google`: Bricolage Grotesque (display), Atkinson Hyperlegible (body), IBM Plex Mono (evidence chrome).
- All content = JSON under `content/`, typed by `lib/types.ts`. No CMS. Update = edit JSON, rebuild.

## Design sources (authoritative)
- `Documents\Civic\Election 2026 Site\Design System.dc.html` — tokens + all components
- `...\Landing.dc.html` — landing page (mobile-first, max-w 640px)
- `...\Ward 4.dc.html` — ward page template (incl. post-election flip via `postElection` flag)

## Routes (all static)
| Route | Source content |
|---|---|
| `/` | landing; ward map + picker grid + mayor entry + citywide links |
| `/ward/[n]` (1–14) | `content/wards/ward-NN.json` |
| `/mayor` | `content/mayor.json` |
| `/votes` | `content/votes.json` — the 12-vote scorecard matrix |
| `/issues` | `content/citywide.json` |
| `/tax-dollar` | `content/citywide.json` (tax section) |
| `/how-to-vote` | `content/how-to-vote.json` |
| `/glossary` | `content/glossary.json` |
| `/methodology` | `content/methodology.json` |

## Editorial rules enforced in rendering
- Candidates alphabetical by surname; identical card geometry; uniform initials tile (no photos in v1).
- SAY (platform, white bg) vs DID (record, teal-tint bg behind 2px ink rule) are different rooms.
- Vote positions: teal/ochre + shape (● ○ —) + word — never colour alone; no good/bad colouring.
- Every claim slot renders its source chip; every page shows "Researched <date>" + corrections email.
- "No platform published yet" / "No response" stated plainly, never snidely.
- Jurisdiction chip on every issue card (■ filled = city decides; □ hollow = province/shared).
- `postElection` flag in `content/site.json` flips seat badges and record chips (v2 promise tracker).

## Ward lookup (v1)
Manual picker (map + numbered grid) + link to the city's official ArcGIS boundary map. No FSA/postal
geocoding in v1 — an FSA table is approximate and must never silently misroute; planned for v1.5
alongside the newspaper-graphic maps.

## Out of scope v1 (per GAMEPLAN.md)
Maps (v1.5), promise tracker + campaign finance (v2), email signup wiring (slot only), Spanish toggle.

## Verify before launch (carried from content package README)
ArcGIS boundary check per ward · CBC quote spot-check · JS-rendered candidate sites manual pass ·
Aug 24 certified-list refresh · confirm `corrections@londondecides.ca` alias exists in Zoho.
