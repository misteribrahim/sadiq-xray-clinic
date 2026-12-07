# Sadiq Digital X-Ray Clinic (Next.js)

## Run locally
    npm install
    npm run dev        # http://localhost:3000

## Edit your details
Open `lib/data.js`: change phone, WhatsApp number, address, hours and the X-ray texts.
To add an X-ray type, copy one object in `services` and give it a new `slug`.

## Free hosting (static)
    npm run build      # creates the `out/` folder
Upload the project to GitHub and import it in Vercel or Netlify (free), or host the `out/` folder on GitHub Pages / Cloudflare Pages.

## Added
- `/location/` page + Google Maps block (edit address in `lib/data.js`: `fullAddress`, `mapQuery`)
- Logo: `public/logo.svg`, favicon: `app/icon.svg`
- Images: `public/images/*.jpg` (illustrative; replace with your own real X-ray films if you like, same file names)
- SEO: metadata, JSON-LD (clinic, FAQ), sitemap, FAQ and local content. Set the live domain in `lib/data.js` (`site`).
