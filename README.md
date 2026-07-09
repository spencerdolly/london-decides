# London Decides

A nonpartisan voter-education web app for the City of London, Ontario's 2026 municipal election.

**Live:** https://londondecides.ca

## About

London Decides helps residents cast an informed vote by presenting clear, sourced **issue briefs** on the questions that actually decide the city — housing, safety, budget, and growth — alongside an interactive ward map and candidate information, in plain language and without partisan spin. Built and maintained independently.

## Stack

- **Next.js 16** (App Router) · **React 19** · **TypeScript**
- **Tailwind CSS 4**
- Static build, deployed on **Vercel**
- Interactive **ward map** generated from open GeoJSON boundary data, with point-in-polygon lookup to place an address in its ward

## Structure

```
app/         Routes and pages (App Router)
components/  UI components
content/     Issue briefs and structured election content
lib/         Data and helpers (ward lookup, formatting)
scripts/     Build-time geometry generation from open ward-boundary GeoJSON
public/      Static assets
```

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static production build
```

## Notes

An independent civic project — the content is nonpartisan and sourced. The codebase is shared here as a portfolio reference.
