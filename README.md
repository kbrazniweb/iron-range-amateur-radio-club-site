# Iron Range Amateur Radio Club Website

Single-page website for the Iron Range Amateur Radio Club, Inc. (`N8LVQ`), an
ARRL-affiliated club serving Iron County and the western Upper Peninsula.

## Source Content

The site content is adapted from the ARRL club listing:

https://www.arrl.org/Groups/view/iron-range-amateur-radio-club-inc

The public ARRL listing uses placeholder images for the club and officers. No
publicly usable officer headshots or club-specific images were found during the
build, so the design uses minimalist call-sign cards and radio-inspired visual
treatments instead of fabricated portraits.

## Local Development

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

Run checks:

```bash
npm run format:check
npm run lint
npm run build
```

Format files:

```bash
npm run format
```

## AWS Amplify Deployment

This repo includes an `amplify.yml` build spec for AWS Amplify Hosting.

Suggested setup:

1. Create a new Amplify app from the GitHub repository.
2. Select the `main` branch.
3. Let Amplify detect the included `amplify.yml`.
4. Build command: `npm run build`.
5. Output directory: `.next`.

For local parity with Amplify, use `npm ci` before `npm run build` on a clean
checkout.
