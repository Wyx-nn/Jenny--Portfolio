# Jenny (Yuxin) Wang Portfolio

This folder now contains two things:

1. The original Stitch export and reference files:
   - `code.html`
   - `DESIGN.md`
   - `screen.png`
   - `project-brief.md`
   - `portfolio-final-content.md`
   - `portfolio-links.md`
2. A cleaned first-pass front-end implementation:
   - `index.html`
   - `styles/main.css`
   - `scripts/site-content.js`
   - `scripts/main.js`
   - `assets/images/*`
   - `serve.ps1`

## What Changed

- The single exported page was split into reusable sections:
  - Home
  - About
  - Work
  - Selected Visual Work
  - Contact
  - Footer
- Final copy and external links were centralized in `scripts/site-content.js`.
- Tailwind CDN and large inline configuration were replaced with a maintainable stylesheet.
- The new site keeps the same overall hierarchy and light editorial tone from the Stitch export.

## Run Locally

This environment does not have `node`, `npm`, or `python` on the PATH, so the project includes a PowerShell static server.

Run:

```powershell
powershell -ExecutionPolicy Bypass -File .\serve.ps1
```

Then open:

```text
http://localhost:4173
```

Press `Ctrl+C` in the terminal to stop the server.

## Notes

- Original Stitch reference files were left in place.
