# TENS domain landing

Cloudflare Pages serves the static promo homepage at the domain root, and the playable app at
`/web/`. These routes share an origin, so no browser save needs to be copied. Existing installed
shortcuts still reach the game; see [PWA migration](PWA_REFERENCE.md#custom-domain-routing-and-installed-app-migration).
Cloudflare's production and unprotected preview Git integrations must be independently held or access-protected so main/PR changes never automatically publish gameplay or internal candidates. Keep the existing artifact unchanged until the owner explicitly promotes an exact verified main SHA with the production profile. The GitHub Pages manual workflow does not change Cloudflare settings; see [Public web promotion](AUTOMATION.md#public-web-promotion-deployyml-1820).
The original portfolio project page stays live. Native and GitHub Pages builds do not copy these
pages. The platform URLs
`/ios/` and `/android/` are durable independently of store status. The iOS route uses the
existing TestFlight invite; the Android route offers the web app until there is a public native listing.

The portfolio project page is the editorial source for the screenshots, official trailers, teasers, feature ads and
install instructions. Refresh the generated pages from a checkout of that site:

```sh
node scripts/sync-domain-landing.mjs ../website/public "$(git -C ../website rev-parse HEAD)"
```

The HTML rewrites local navigation for the TENS domain, and copies only the shared CSS/JavaScript.
Media URLs retain their existing version query and canonical portfolio host, so the two sites
don't duplicate the media files. The app-specific platform copy is maintained in the sync script.
New marketing asset revisions need a fresh sync when their URLs or captions change. Run the sync
after the portfolio deployment is live, so the regenerated links already resolve.
The "Support TENS" funding section (`id="funding"`) and its jump-nav link come from the portfolio source
too; the sync adds the footer link only when the source page has that section, so add both there before re-syncing or they are dropped. The generator normalizes the funding section's
`project-section` class to `section project-section` when needed to preserve the landing page's prose styling.
