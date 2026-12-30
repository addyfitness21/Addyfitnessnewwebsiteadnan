---
name: run-addy-fitness
description: Run, start, build, test, check or screenshot the Addy Fitness website (Next.js). Use after changing a page, header or price to see it working.
---

Next.js site with no backend and no environment variables. Run commands from the project folder.

## Check a production build

Build a copy, so the running dev server keeps its `.next` folder:

```bash
T="$(mktemp -d)" && rsync -a --exclude node_modules --exclude .next --exclude .git ./ "$T/" && cd "$T" && npm ci && npx next build
```

From that copy, start it and open every page:

```bash
(npx next start -p 3218 > /dev/null 2>&1 &) ; sleep 4 ; python3 .claude/skills/run-addy-fitness/check-site.py http://localhost:3218
```

Stop it with `lsof -ti tcp:3218 -sTCP:LISTEN | xargs kill`.

## Look at pages

Start `addy-fitness` from `.claude/launch.json` (port 3217) in the Browser pane. Check 375, 820, 1024 and 1440 px wide.

## Good to know

- Code checks: `npx tsc --noEmit` and `npx eslint src`.
- A hidden Browser pane can freeze entrance animations, so photos look missing. Finish them before a screenshot:
  `document.querySelectorAll('.rise, .stat-bar, .grow-bar').forEach(e => e.getAnimations().forEach(a => a.finish()))`
- Booking, contact and partner forms open WhatsApp with a ready message. Replace `window.open` when testing and never send it.
- Headers: the home header fills one screen. Every other page uses the short `PageHero.tsx` (about 430 px on a laptop): a title, one sentence, one button or field, one quiet link and one picture. `ProductCard.tsx` and `Steps.tsx` are shared by the list and product pages.
