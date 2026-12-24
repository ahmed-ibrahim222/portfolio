# Ahmed Ibrahim — Portfolio

A short four-chapter Canvas introduction leads into About, Skills, Experience, Projects, Certificates and Contact. The site uses system fonts and local media. It works offline except for external links. No dependencies or build step are required.

## Run locally

Open `index.html` directly in a modern browser. For a local HTTP preview with Node.js installed, open a terminal in this folder and run

```powershell
node server.js
```

Visit [the local preview](http://127.0.0.1:4173). Press Ctrl+C in the terminal to stop the server. To use another port in PowerShell, set `$env:PORT = 4196` before starting the server, then visit [port 4196](http://127.0.0.1:4196).

## Edit the site

- `index.html` contains the portfolio copy, project links, certificate cards, email, phone and GitHub profile. Kindo describes Ahmed’s co-founder role and contributions to product ideas. Only the public site is linked.
- `style.css` controls typography, colors, responsive layouts and the sticky stage. The cyan accent lives in `--cyan`.
- `mark.svg` is the monogram and favicon.
- `portfolio.js` maps native scroll position to chapter progress and project depth. It handles the menu, active section and accessible screenshot viewer.
- `assets/` contains desktop and portrait screenshots of Nova Store, HealthPlus Pharmacy and Kindo. The E-Book carousel shows four original window captures from [the Java Swing project](https://github.com/ahmed-ibrahim222/online-library-java) running on Java 8. They show Book, Author, Publisher and the main menu. No database connection or sample records were needed for the captures.
- EraaSoft is a text-only credential card. The Enactus image and Yanfaa PDF are supplied credentials; the Yanfaa PNG is a rendered preview of the PDF. Keep originals intact when updating credentials.
- `scene.js` draws the office, database and network. It caches the detailed office illustration and draws the requested frame on demand. There is no continuous animation loop.
- `server.js` serves an explicit list of public files on the local computer only.

## Static hosting

The site uses relative paths for GitHub Pages compatibility. The public site consists of `index.html`, `mark.svg`, `style.css`, `scene.js`, `portfolio.js` and the complete `assets/` directory. Node.js is only used for the optional local preview. Publishing would make all linked credentials and contact details public.

## Replace the artwork

To change just the workspace, edit `paintOffice(width)` in `scene.js`. Its image uses a 1600 × 1000 coordinate system. The zoom aims at the laptop near (1040, 586). Keep the left side dark enough for desktop text.

For a finished film or image sequence, replace the implementation of `createRenderer(canvas)` in `scene.js` while keeping its two returned methods.

1. `resize(small)` sizes the canvas for the viewport. The boolean indicates a narrow or portrait layout. Use a compact still image for the opening frame and keep a cap on the drawing resolution.
2. `draw(t)` displays a frame at a position from 0 to 3. The four integer positions correspond to The Developer, Into the Code, Into Intelligence and Back to Reality. Use `t / 3` as normalized progress. For an image sequence, choose `Math.round((frameCount - 1) * t / 3)` and cache a small set of adjacent frames. For video, seek a paused, muted video once its metadata is ready. Keep the last ready frame visible during decoding and discard stale requests when scrolling reverses.

Add local media paths and their MIME types to the allowlist in `server.js` if using the preview server. Keep navigation and portfolio text in HTML.

## Check the experience

- On a desktop, scroll slowly through the office, database, network and back to the office. Reverse direction at several points. Try the four chapter buttons.
- Press Tab on page load and activate **Skip introduction**. Test all navigation and project links, then use **Back to top**.
- On a phone, open the menu, use the links and check that Escape returns focus to the menu button. Check that the page fits the viewport without horizontal scrolling.
- Enable reduced motion in system or browser preferences. The introduction should show a single static illustration and flow directly into About. Narrow screens, portrait layouts, coarse primary pointers and very short windows also use the still version.
- Use Enter on each project preview. Switch between desktop and portrait captures. In E-Book, use the previous and next buttons, arrow keys or a horizontal swipe to browse all four screenshots. Enlarge a screenshot and browse again. Escape should close the preview and return focus to the same slide.
- Open each certificate, check the PDF and confirm project and contact links. With reduced motion enabled the project previews should stay still.
