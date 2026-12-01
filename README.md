# Kampala Property Boost

The official marketing website for **Astute Property Managers** — a conversion-focused site targeting landlords in Kampala, Uganda.

## Overview

A single-page-application marketing site designed to generate property-management leads through:

- **Lead capture forms** (React Hook Form + Zod validation) that redirect to a thank-you page
- **WhatsApp and phone integration** for direct enquiries
- **Lead magnets** — free property audit and downloadable landlord kit
- **SEO** via per-page meta tags (`react-helmet-async`)

## Pages

| Route | Purpose |
|---|---|
| `/` | Homepage |
| `/services` | Property management services |
| `/packages` | Pricing packages |
| `/areas` | Kampala service areas |
| `/results` | Results and case studies |
| `/audit` | Free audit lead magnet |
| `/kit` | Downloadable landlord kit |
| `/about` | Company information |
| `/contact` | Contact page |
| `/thank-you` | Post-submission confirmation |

## Tech Stack

- **Vite 5** + **React 18** + **TypeScript** (SWC)
- **Tailwind CSS** + **shadcn/ui** (Radix UI primitives)
- **React Router 6** — client-side routing
- **React Hook Form** + **Zod** — forms and validation
- **Recharts**, **Framer Motion**, **Lucide** — data display and animation
- **Vitest** + **Testing Library** — unit tests

## Getting Started

Requires Node.js 18+ and npm.

```sh
# Clone the repository
git clone https://github.com/protum/kampala-property-boost.git
cd kampala-property-boost

# Install dependencies
npm install

# Start the development server
npm run dev
```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server with hot reload |
| `npm run build` | Production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |
| `npm test` | Run tests (Vitest) |
| `npm run test:watch` | Run tests in watch mode |

## Deployment

The site is a static frontend and can be deployed to any static host (Lovable, Vercel, Netlify, GitHub Pages). There is no backend — leads are handed off via WhatsApp/phone.

## Project Structure

```
src/
├── components/     # Header, Footer, LeadForm, CTABlock, WhatsAppButton, ui/
├── pages/          # One file per route (see table above)
├── hooks/          # Shared React hooks
├── lib/            # Utilities
└── test/           # Test setup
```
