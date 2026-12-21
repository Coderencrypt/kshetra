# Kshetra Consulting

A responsive institutional advisory website presenting Kshetra's Data Design Integrator approach: connecting strategy, operational systems, product engineering and governance to measurable service outcomes.

## Technology

- Next.js 15 App Router and React 19
- TypeScript 5
- Tailwind CSS 4 with semantic design tokens
- Lucide React icons
- Source Serif 4 and IBM Plex Sans

## Requirements

- Node.js 20 LTS or newer
- npm

## Run locally

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build and verify

```bash
npx tsc --noEmit
npm run build
npm start
```

`npm start` serves the production build and should be run after `npm run build`.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Data Design Integrator overview, architecture, sectors, governance and enquiry form |
| `/practices/business-consulting` | Business consulting methodology and deliverables |
| `/practices/value-services` | Service design methodology and deliverables |
| `/practices/operational-strategy` | Operational strategy methodology and deliverables |
| `/work` | Filterable case studies and policy briefs |
| `/work/district-welfare` | Illustrative district welfare case study |
| `/insights` | Searchable and filterable briefs with downloadable executive summaries |
| `/about` | Institutional mandate, governance ethos, leadership and ecosystem |
| `/fellowships` | Fellowship pathways |
| `/data-design`, `/sectors` | Redirect to the corresponding home-page sections |

## Project structure

```text
app/                    App Router pages, metadata, sitemap and robots routes
components/
  sections/             Page sections and interactive catalogues
  ui/                   Shared navigation, cards, filters and controls
content/
  briefs/               Editorial MDX source drafts
  case-studies/         Case-study source material
lib/data.ts             Typed sectors, practices, services and publication data
styles/tokens.css       Semantic color and typography tokens
tailwind.config.ts      Tailwind theme reference
types/                  Asset type declarations
```

The site-facing content and TypeScript interfaces are maintained in `lib/data.ts`. MDX files in `content/` are editorial source material.

## Configuration notes

- Set `NEXT_PUBLIC_SITE_URL` when deploying to a non-default domain. It is used for metadata, the sitemap and robots file.
- The enquiry form validates the requested fields and opens a prefilled email draft. It does not submit data to a server or store it.
- The district welfare case study is explicitly illustrative; its measures are not claimed client results.
- `package.json` overrides Next.js's nested PostCSS dependency to a patched release. Keep the override and lockfile in sync when updating dependencies.

## Before publishing

1. Review the institutional, legal and leadership copy for accuracy.
2. Replace the illustrative case-study content with approved material, or keep its illustrative label.
3. Configure the production domain and any real enquiry-processing service before replacing the current email-draft behavior.
4. Run `npm ci`, `npx tsc --noEmit`, `npm run build` and `npm audit`.
