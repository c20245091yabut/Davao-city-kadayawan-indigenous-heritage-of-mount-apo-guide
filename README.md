# Davao City Kadayawan Indigenous Heritage & Mount Apo Guide

A four-page cultural heritage and visitor guide to Davao City, its annual celebrations, and the landscapes around Mount Apo. The site is built with Astro, Tailwind CSS v4, and GSAP.

## Run locally

This project requires Node.js 22.23.4 or newer.

```sh
npm install
npm run dev
```

The local development server is available at `http://localhost:4321`.

## Build

```sh
npm run build
```

With the Vercel adapter enabled, test locally with `npm run dev` and verify production output with `npm run build`. Deploy through Vercel to exercise the serverless contact endpoint.

## Pages

- `/` — destination overview and featured highlights
- `/landmarks` — six heritage, conservation, and nature highlights
- `/festivals` — annual celebrations and visitor etiquette
- `/visit` — practical visitor information and a Resend-powered inquiry form

## Project structure

```text
src/
  components/  Reusable page sections, cards, navigation, and form
  data/        Landmark and festival content
  layouts/     Shared document layout
  pages/       Astro file-based routes
  scripts/     GSAP animations
  styles/      Tailwind entry point, design tokens, and site styles
```

## Contact form setup

1. Create a Resend account and a sending API key. The `onboarding@resend.dev` test sender can only deliver to the email address registered to that Resend account.
2. Copy `.env.example` to `.env` and set `RESEND_API_KEY` and `CONTACT_TO_EMAIL`. Keep `.env` private; it is ignored by Git.
3. Restart the dev server after changing `.env`, then run `npm run dev`. Without valid credentials, submissions safely redirect to `/error`.
4. On Vercel, add both values under Project Settings → Environment Variables, then redeploy.

The server validates all form fields and quietly ignores honeypot submissions. Visitor schedules, access, permits, and festival dates can change; confirm them with official local sources. The guide is an independent educational resource and is not an official city tourism website.

## Deployment

Deploy the repository with Vercel’s Astro preset or the Vercel CLI. The Vercel adapter is required for the server-side contact endpoint.
