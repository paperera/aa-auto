# A A Auto Services

Responsive React site for the owner-run auto repair shop in Lancaster, Pennsylvania.

## Local development

```sh
npm ci
npm run dev
```

Run the production checks with:

```sh
npm run build
npm run lint
```

## Google Analytics

Analytics stays disabled unless a GA4 measurement ID is configured. For local production builds, set `VITE_GA_MEASUREMENT_ID` in an ignored `.env.local` file. For GitHub Pages, add `VITE_GA_MEASUREMENT_ID` as a repository Actions variable.

## GitHub Pages

The `main` branch deploys automatically through [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml). In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

The default published URL is <https://paperera.github.io/aa-auto/>.
