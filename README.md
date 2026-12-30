# Addy Fitness

Next.js website for AddyFitness: online training, diet plans, doctor consults and gym partnerships.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000. For the live version: `npm run build`, then `npm start`.

## Where to change things

| What | File |
| --- | --- |
| Phone, email, address, hours | `src/lib/site.ts` |
| Prices, programs, diet plans, specialists, gym models | `src/lib/catalog.ts` |
| Blog articles | `src/lib/posts.ts` |
| Photos | `public/photos` (listed in `src/lib/images.ts`); cut-out people are in `public/people` |
| GIFs on plan, class, doctor and gym model cards | `public/gifs`, named after the page: `weight-loss.webp` (or `.gif`) plays on `/nutrition/weight-loss`; tall 4:5 pictures of about 480 × 600 fit best. Refresh the page to see new ones; the live version needs a new build |
| Colours and fonts | `src/app/globals.css` |

A training program with an empty `price` shows as "Coming soon". A doctor's `fee` left as `null` shows as "On consult".

## Not connected yet

- Forms and bookings open WhatsApp with a ready message. Nothing is stored on a server.
- Login is a demo: no code is texted, and any 4 digits work.
- There is no online payment.
- Terms, privacy and refund pages hold placeholder text.
