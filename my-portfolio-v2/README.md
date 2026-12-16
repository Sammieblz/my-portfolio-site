# Samuel Ndubuisi Portfolio v2

A SvelteKit portfolio with prerendered project pages, a VisionPlayground demo gallery, a linked résumé, and a server-side contact form. GSAP drives the scroll sequences. Motion handles the project card springs. The full site remains readable with reduced motion enabled.

## Local development

From `my-portfolio-v2`, using Node.js 24:

```sh
npm ci
npm run dev
```

`npm run build` generates Vercel's deployment output in `.vercel/output/`. Use `npm run preview` to inspect the production build locally.

## Vercel

Set the project's Root Directory to `my-portfolio-v2`. Use the SvelteKit preset, Node.js 24, and the build command `npm run build`. Leave Output Directory at the framework default so Vercel deploys the contact function along with the prerendered pages.

The default production URL is `https://sndubuisi.vercel.app`. If v2 goes live on a different hostname, set `VITE_SITE_URL` to its HTTPS origin in Vercel and rebuild. Canonical links, the sitemap, and social image URLs all use that setting.

## Contact form

The contact form uses the same Formspree form as v1. Set `FORMSPREE_ENDPOINT` in Vercel to change the destination. The value must be an HTTPS `formspree.io/f/…` URL. The site sends the visitor's name, email, optional subject, and message to Formspree.

`POST /api/contact` checks the request origin, size, and allowed fields before forwarding. It accepts only text fields and has no database access. A honeypot filters basic bots, and each function instance allows up to five submissions per IP address every ten minutes. A [Vercel Firewall rate limit](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting) scoped to `POST /api/contact` can enforce a limit across instances.

## Search appearance

After deployment, verify the production URL in [Google Search Console](https://search.google.com/search-console), submit `/sitemap.xml`, and use URL Inspection on the home page and any priority project pages. The sitemap lists each public page at its canonical URL.

Vercel sends the original About, Projects, Contact, and résumé URLs to their v2 destinations.

Update project titles, descriptions, and links in `src/lib/portfolio.js`. Published images are in `static/media/`, each page's 1200 × 630 share card is in `static/social/`, and the résumé is in `static/docs/`. The supplied source photos and design reference video are local under `Public/`.
