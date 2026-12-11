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
npm run preview
```

## Pages

- `/` — destination overview and featured highlights
- `/landmarks` — six heritage, conservation, and nature highlights
- `/festivals` — annual celebrations and visitor etiquette
- `/visit` — practical visitor information and an accessible inquiry form layout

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

## Notes

The inquiry form is a front-end demonstration and does not send messages. Visitor schedules, access, permits, and festival dates can change; confirm them with official local sources. The guide is an independent educational resource and is not an official city tourism website.

## Deployment

Deploy the repository with Vercel’s Astro preset or the Vercel CLI. No server adapter is required for the static guide.
