# AERIE 2.0

A Next.js architecture and interiors exhibition. Use Node.js 20.9 or later.

```sh
npm ci
npm run dev
npm run lint
npm run typecheck
npm run build
npm start
```

## Scene and content

The homepage previews the original live Aether House model with its five chapters. `/projects/aether-house` retains the original Lenis and GSAP guided experience with ambient audio and the day-to-night study. Its scene index includes a low-power still-image option. `/projects/aether-house/model` uses the same geometry in a manual exterior and floor-cutaway study. It includes model-space annotations. The model is a concept study and the schematic drawings are for discussion.

Project and article data are in `lib/content.ts` and `lib/collection.ts`. Material descriptions, photos and process stages are in `lib/exhibition.ts`. Verified team names and roles can be supplied in the list in `app/(studio)/studio/page.tsx`. The eight portfolio projects are expressly fictional concept studies. See `IMAGE-CREDITS.md` for image provenance.

## Hosting and inquiries

This project uses the standard Next.js Node build. Static export can neither submit server-side inquiries nor use the default image optimizer, so this delivery uses the runtime already present in the previous AERIE revision. Run locally with `npm run dev` or serve a built version with `npm start`.

Set `SITE_URL` to the public HTTPS site origin at build and runtime for canonical metadata, sitemap, crawler instructions and the inquiry origin check. Local defaults are excluded from indexing.

Both the consultation and standard contact form use `POST /api/inquiries`. For a persistent Node server set `INQUIRY_DATA_DIR` to a private, writable volume outside the web root. The local default is `.data/inquiries/`. The server only returns a receipt after an atomic write. Staff can look up a file by reference ID. No email delivery is configured.

On Vercel or another host with an ephemeral filesystem, set `INQUIRY_WEBHOOK_URL` to a durable HTTPS receiver, plus the optional server-side `INQUIRY_WEBHOOK_TOKEN` for authentication. The same validated JSON record is sent once per submitted request as a POST, including the generated ID and an optional consultation object. Configure that receiver to return 2xx only after accepting the record. On Vercel without a receiver, the site explicitly shows that online inquiry submissions are unavailable. Keep credentials in host environment settings.
