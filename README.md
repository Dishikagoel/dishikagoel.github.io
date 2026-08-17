# dishikagoel.github.io

Personal portfolio site for Dishika Goel. Plain HTML/CSS/JS — no build step.

## Run locally

Open `index.html` in a browser, or:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy to GitHub Pages

The folder is already named after the GitHub Pages user-site convention
(`<username>.github.io`), so the site goes live at the root URL:

```bash
git init
git add .
git commit -m "Portfolio site"
gh repo create Dishikagoel/dishikagoel.github.io --public --source . --push
```

Then in the repo settings on GitHub: **Settings → Pages → Deploy from branch → main / root**.
The site appears at **https://dishikagoel.github.io** within a couple of minutes.

## Updating the resume

Replace `Dishika_Goel_CV.pdf` with the new file (keep the same name) and push.
