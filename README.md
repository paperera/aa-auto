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

The production site loads the Google Tag Manager container `GTM-TPNR25K9`. Configure the desired GA4 tag and triggers in that GTM container. For a different local container, set `VITE_GTM_ID` in an ignored `.env.local` file.

## GitHub Pages

The `main` branch deploys automatically through [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml). In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

The default published URL is <https://paperera.github.io/aa-auto/>.
