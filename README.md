# Jay Trivedi — Marriage Biodata & Family Portfolio

A refined, modern, static marriage biodata and family portfolio website built with pure **HTML5, CSS3, and Vanilla JavaScript** — ready to open in VS Code and host directly on **GitHub Pages** with zero `npm` installation.

## Structure
```text
jay-trivedi-marriage-portfolio/
├── index.html                        # Main website
├── server.py                         # Optional local Python preview server
├── .nojekyll                         # Clean GitHub Pages serving
├── README.md                         # Customization & deployment guide
└── assets/
    ├── css/style.css                 # Ivory & Charcoal editorial themes
    ├── js/data.js                    # All personal, family, kundali & photo data
    ├── js/main.js                    # Slideshow, grid, lightbox, passcode & share logic
    ├── photos/                       # photo1.jpg .. photo5.jpg (add photo6..8 anytime)
    └── docs/Jay_Trivedi_Biodata.pdf  # Downloadable biodata PDF
```

## Easy Customization in VS Code
1. **Update Text / Kundali / Passcode**: Open `assets/js/data.js`:
   - Fill in exact **Birth Time**, **Birth Place**, **Rashi / Nakshatra**, or **Manglik Status** under `kundali.particulars`.
   - To enable the 4-digit privacy passcode screen, change `privacyLock.enabled` from `false` to `true` (default passcode: `1412`).
2. **Add 2–3 More Photos (for 7–8 total)**: Drop `photo6.jpg`, `photo7.jpg`, `photo8.jpg` into `assets/photos/` and uncomment their entries in `assets/js/data.js`.
3. **Preview Locally**: Run `python server.py` (or `python3 server.py`) in VS Code terminal.

## Deploy to GitHub Pages
1. Create a new repository on GitHub (e.g., `biodata` or `jay-trivedi-biodata`).
2. Push this folder:
   ```bash
   git init
   git add .
   git commit -m "Launch marriage biodata portfolio"
   git branch -M main
   git remote add origin https://github.com/Jayu1214/<repo-name>.git
   git push -u origin main
   ```
3. In GitHub **Settings → Pages**, set **Source** to **Deploy from a branch** → `main` / `/ (root)` → **Save**.
