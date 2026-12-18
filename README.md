# Thái Ngọc Trâm — Academic Portfolio

A responsive, four-language academic portfolio built with plain HTML, CSS and JavaScript.

## Files
- `index.html` — page content and structure
- `styles.css` — layout, typography, colors and responsive styles
- `script.js` — language translations and editable contact links
- `assets/` — place your portrait and CV here

## Before publishing
1. Open `script.js` and edit the `PROFILE` object:
   - `email`: your public contact email
   - `linkedin`: your LinkedIn profile URL (optional)
   - `cv`: for example `assets/Thai-Ngoc-Tram-CV.pdf` (optional)
2. Replace the portrait placeholder in `index.html` with your photo. Search for:
   `<div class="portrait-placeholder">`
   Replace that block with:
   `<img class="portrait-image" src="assets/profile.jpg" alt="Portrait of Thái Ngọc Trâm">`
   Then add this to `styles.css`:
   `.portrait-image { width:100%; height:430px; object-fit:cover; display:block; }`
3. Review all dates, institution names, degree wording, language levels, thesis title and descriptions. Edit any detail that needs correction.
4. Add your CV PDF to `assets/` if you want a download link.
5. Remove any sections you do not want to publish.

## Preview locally
Double-click `index.html` to open it in a browser. For best results, use VS Code with the Live Server extension, or run a local static server.

## Publish with GitHub Pages
1. Sign in to GitHub and create a **new public repository**. A name such as `academic-portfolio` is fine.
2. Upload `index.html`, `styles.css`, `script.js`, and the `assets` folder (if used) to the repository root.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then click **Save**.
6. Wait for GitHub Pages to publish. Your website URL will look like:
   `https://YOUR-USERNAME.github.io/academic-portfolio/`
7. Whenever you edit the files and push/upload the changes to `main`, GitHub Pages republishes the site.

## Notes
- The language selector supports Vietnamese, English, Simplified Chinese and Russian.
- The site uses Google Fonts when an internet connection is available; system fonts are used as fallbacks.
- Do not publish private contact details unless you want them to be public.
- The sample text is a starting draft. Proofread translations and academic terminology before sharing the site professionally.
