# VANAM — ARAKU NATURALS

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Deploy to Cloudflare Pages

The production build prerenders the storefront into static files in `dist`, which can be served by Cloudflare Pages.

In Cloudflare Pages, use the React (Vite) framework preset, build command `npm run build`, and build output directory `dist`. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` as build environment variables.

```sh
npm run build
npm run preview
```
