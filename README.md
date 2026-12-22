# homebutler.dev

The landing page of [HomeButler](https://github.com/Higangssh/homebutler):
React, Vite and one stylesheet, drawn into plain HTML when it is built and
served by Cloudflare.

A merge to `main` goes live at once. Read [RULES.md](RULES.md) before changing
anything, and [DESIGN-BRIEF.md](DESIGN-BRIEF.md) before changing how it looks.

```bash
npm ci
npm run dev                      # local preview
npm run lint
npm run build
python3 tools/check-assets.py    # the product repository next door has the originals
```
