# Irish Charity Ball

Website for the **St. Patrick's Day Charity Ball 2027**, hosted by the Irish Society of Ethiopia on Saturday 20 March 2027 at the Sheraton Addis.

Built with SvelteKit as a static site and deployed to GitHub Pages.

## What's on the site

- **Home page**: hero with countdown, tickets, the charities the ball supports, the Ireland & Ethiopia chronology, gallery, sponsorship, news and footer
- **Stories** (`/stories/<slug>`): each Ireland & Ethiopia story gets its own shareable page, with its sources
- **Tickets** (`/tickets`): online booking in US$ or birr, with a test payment flow until StarPay is connected (see [docs/PAYMENTS.md](docs/PAYMENTS.md))

## Updating the content

Everything the committee changes lives in `src/lib/content/`:

| File | What's in it |
|---|---|
| `event.ts` | Date, venue, time, charity partner, ticket prices, contact emails, "what happens on the night" |
| `charities.ts` | Featured charity and the year-by-year list |
| `stories.ts` | Ireland & Ethiopia stories and their sources |
| `news.ts` | News items |
| `sponsors.ts` | Sponsorship tiers and past sponsors |
| `gallery.ts` | Gallery photos and captions |

Details still waiting on the committee are wrapped in `tbc('...')`. In draft mode they show with a yellow **TBC** highlight. With draft mode off, they show as "Coming soon" or are hidden. Replace `tbc('...')` with the real text once confirmed.

Images go in `static/images/` as a `.jpg` and a `.webp` of the same name, about 1000px on the long side.

## Running it locally

```sh
npm install
cp .env.example .env
npm run dev
```

Other commands: `npm test`, `npm run check`, `npm run build`, `npm run preview`.

## Deploying

Every push to `main` builds and deploys to GitHub Pages through `.github/workflows/deploy.yml`. One-time setup: in the repository's **Settings → Pages**, set **Source** to **GitHub Actions**.

Settings live in **Settings → Secrets and variables → Actions → Variables**:

| Variable | Default | Purpose |
|---|---|---|
| `DRAFT_MODE` | `true` | Show TBC highlights for the committee. Set `false` for launch |
| `PAYMENT_PROVIDER` | `sandbox` | `sandbox` or `starpay` |
| `STARPAY_CHECKOUT_URL` | | StarPay checkout function URL (see docs/PAYMENTS.md) |
| `SITE_URL` | the GitHub Pages URL | Full public URL including any path, used for share previews and payment return links |
| `BASE_PATH` | `/<repo name>` | Leave empty once a custom domain is set |

## Before launch

Open items from the committee's brief: start time, 2027 prices, charity partner, amounts raised, in-person sales, band/DJ/menu, auction link, sponsors and logos, contact emails, photo permission for the guests in the gallery, and domain and hosting. StarPay's API and sandbox details are needed to switch on real payments.
