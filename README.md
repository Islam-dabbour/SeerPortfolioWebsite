# SEER

One-page site for SEER, an early-stage marine technology project based in Aqaba, Jordan.

Plain HTML, CSS, and JavaScript. No framework and no application backend in this repository. The live site is hosted on Vercel.

## Files

- `index.html` — page content, language toggle, suitability demo, and contact details
- `styles.css` — ocean theme, mobile-first layout, RTL, reduced-motion support
- `script.js` — English/Arabic switching, mobile menu, demo sliders, scroll-in animation
- `success.html` — honest status page; it does not claim that a message was sent
- `404.html` — SEER-styled not-found page used by Vercel
- `favicon.svg` — SEER mark
- `vercel.json` — static hosting headers for Vercel

## Local preview

```bash
python3 -m http.server 8000
```

Open `http://127.0.0.1:8000`.

Unknown paths show the browser or local server 404 page during this simple preview. Vercel serves `404.html` for missing routes after deploy.

## Hosting

The project is deployed on Vercel as a static site. Publish the repository root. No build command is required.

`vercel.json` sets `X-Content-Type-Options` and `Referrer-Policy`.

## Contact

Published contact details:

- Website: https://seerportfolio.vercel.app/
- Email: hello@seer-aqaba.com
- Phone: +962 3 555 0148

The previous Netlify form cannot run on Vercel. This repository has no form provider, API key, or other submission backend. The contact section therefore lists the published website, email, and phone number, and explains that online form submission is not available. The site does not show a fake success confirmation.

To add a working form later:

1. Configure a provider that works on Vercel, such as a hosted form endpoint or a serverless function with the required environment variables.
2. Do not restore `success.html` as a delivery confirmation unless a real submission has succeeded.

No environment variables are required for the current static site.

## Notes

- Problem statistics are historical figures from the JREDS/GIZ booklet, *Local Fish in Aqaba* (2015). They are not presented as current statistics.
- The existing Smart Sphere prototype is ESP32-based and measures water temperature and TDS.
- A test web application and backend have been developed. The intended workflow is Measure → Match → Guide → Record; only measurement is available in the prototype today.
- GPS, maps, species suitability guidance, catch logging, and further data insights are planned or in development, not completed.
- The suitability sliders are an illustrative demo, not a scientifically validated prediction model.
- SEER does not detect fish underwater, guarantee catches, or determine legal fishing permissions.
