# Web rewarded ads (test only)

Browser game progress and purchases are independent of apps. Existing offline progress
reward rules apply: the user explicitly watches a video for the top-up, only the
successfully viewed callback and terminal result can grant it, no mandatory ads.
No backend, purchase checkout, interstitials or native integration changes.

For a private local test set both environment variables before running the dev server:
```sh
VITE_TENS_WEB_ADS_TEST_ENABLED=true VITE_TENS_WEB_ADS_PUBLISHER_ID=ca-pub-8461267645140497 yarn dev
```
Use an actual eligible offline notice and click its visible Test ad offer. Test mode
can alternate available and unavailable ads. The SDK always uses
`data-adbreak-test=on`; no live requests. Public production and beta profiles, ordinary
web builds and every Capacitor build exclude the web adapter; no browser purchases.
Do not turn this test flag on in a deployed public build.

Live serving is a separate milestone: approved AdSense for Content and H5 Games Ads,
domain authorization/ads.txt, a Google-compliant consent flow, age-appropriate
ad controls, real provider test and CSP compatibility, and explicit configuration.
No live ads should be clicked to test.
See https://developers.google.com/ad-placement/docs/test,
https://developers.google.com/ad-placement/docs/example and
https://developers.google.com/ad-placement/apis/adbreak.
