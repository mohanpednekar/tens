# TENS domain landing

The current Cloudflare Pages build keeps the playable app at the domain root and makes it also
available at `/web/`. It publishes the two platform pages from `site/`; the generated promo
homepage stays in source and is **not** served at the root in this phase. A later root switch
requires a separate decision and PWA-migration verification. The original portfolio project page
stays online in both phases. Native and GitHub Pages builds do not copy these files. The platform URLs
`/ios/` and `/android/` are durable independently of store status. The iOS route uses the
existing TestFlight invite; the Android route offers the web app until there is a public native listing.

The portfolio project page is the editorial source for the screenshots, teasers, feature ads and
install instructions. Refresh the generated pages from a checkout of that site:

```sh
node scripts/sync-domain-landing.mjs ../website/public "$(git -C ../website rev-parse HEAD)"
```

The HTML rewrites local navigation for the TENS domain, and copies only the shared CSS/JavaScript.
Media URLs retain their existing version query and canonical portfolio host, so the two sites
don't duplicate the media files. The app-specific platform copy is maintained in the sync script.
New marketing asset revisions need a fresh sync when their URLs or captions change. Run the sync
after the portfolio deployment is live, so the regenerated links already resolve.
