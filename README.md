# Thaiwaico — GMMTV Shop Pre-Order Cost Calculator

A frontend-only Next.js App Router calculator for estimating GMMTV Shop pre-order costs in Sri Lankan Rupees. Items are stored in React state and synchronized to the browser's local storage.

## Run locally

Install dependencies with `npm install`, then start the development server with `npm run dev`. Open http://localhost:3000.

Run `npm run lint` for ESLint and `npm run build` for a production build.

## Configuration

Copy `.env.example` to `.env.local` and set the exchange rate, cargo rate, commission, courier fees, and Google Form URL there. `.env.local` is ignored by Git; configure the same values in your deployment provider before building.

These are `NEXT_PUBLIC_` variables because the frontend-only calculator uses them in the browser. They will be visible in the built client JavaScript, even though `.env.local` itself is not pushed to GitHub. Do not put credentials or other true secrets in these variables. The displayed estimate is informational; customers should confirm final charges with the admin.
