# SEER

One-page portfolio site for SEER, a startup from Aqaba, Jordan.

Plain HTML, CSS, and JavaScript. No backend. Ready to deploy on Netlify.

## Files

- `index.html` — page content, Netlify contact form, language toggle, suitability demo
- `styles.css` — ocean theme, mobile-first layout, RTL, reduced-motion support
- `script.js` — English/Arabic switching, mobile menu, demo sliders, scroll-in animation
- `success.html` — thank-you page after a Netlify form submission
- `favicon.svg` — SEER mark
- `netlify.toml` — publish the site root

## Local preview

```bash
python3 -m http.server 8000
```

Open `http://127.0.0.1:8000`.

## Netlify

1. Create a new site from this repository.
2. Publish directory: `.` (already set in `netlify.toml`).
3. After the first deploy, open **Forms** in the Netlify dashboard to see `contact` submissions.

The contact form uses Netlify Forms (`data-netlify="true"`). The page currently shows sample contact details for the project: `hello@seer-aqaba.example`, `+962 3 555 0148`, and example Instagram, LinkedIn, and Facebook links.

## Notes

- Problem statistics are cited from the JREDS/GIZ booklet, *Local Fish in Aqaba* (2015).
- The suitability sliders are an illustrative demo, not real predictions.
- No testimonials, partners, extra statistics, or prices are included.
