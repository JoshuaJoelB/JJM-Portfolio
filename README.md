# JJM Portfolio

The personal portfolio site of **Joshua Joel Mateo** — a creative developer and UI/UX designer from Bulacan, Philippines.

The site is a static website. It has no build step and no backend. Open `index.html` in a browser to use it.

## Pages

| File | Content |
| --- | --- |
| `index.html` | Home page. About, services, featured projects, current experience, stack, certifications, affiliations, GitHub activity graph. |
| `projects.html` | All projects, with a featured carousel and detail modals. |
| `experience.html` | Full work and leadership history, as a timeline. |
| `stack.html` | All tools and technologies, grouped by category. |
| `certifications.html` | All certificates. Click a card to see the image and the details. |
| `affiliations.html` | All organizations and roles. |
| `CV.html` | CV page. `CV.pdf` is the download file. |
| `navbar.html` | Sidebar navigation. Loaded into each page by `script.js`. |

## Features

- **Dark and light mode.** The theme is saved in the browser.
- **Responsive layout.** A sidebar on large screens, a slide-in menu on small screens.
- **Project modals.** Each project card opens a carousel of screenshots with a description, the tech stack and links.
- **Interactive dot-matrix background.** Drawn on a `<canvas>` element.
- **GitHub activity graph.** Shows contribution activity from GitHub.
- **Badges marquee.** A scrolling list of Cisco badges. Each badge links to Credly.
- **Skip link and labels.** The pages have a skip link and accessible labels for keyboard and screen reader users.

## Tech stack

- HTML5
- CSS3 (custom properties for the light and dark themes)
- JavaScript (plain, no framework)
- [Bootstrap 5.3](https://getbootstrap.com/) — CSS and JavaScript bundle from a CDN
- [Bootstrap Icons](https://icons.getbootstrap.com/)
- Google Fonts: Geist, Geist Mono and Source Serif 4

## Project structure

```
├── index.html              # Home page
├── projects.html           # All projects
├── experience.html         # Full experience history
├── stack.html              # Full tech stack
├── certifications.html     # Certificates
├── affiliations.html       # Organizations
├── CV.html                 # CV page
├── CV.pdf                  # CV download file
├── navbar.html             # Sidebar, injected at runtime
├── style.css               # All custom styles and theme variables
├── script.js               # Theme toggle, sidebar, menu, GitHub graph, background
├── img/                    # Images, including project screenshots
├── Certificates/           # Certificate images
├── bootstrap-5.3.8/        # Local Bootstrap copy
└── bootstrap-5.3.8-dist/   # Local Bootstrap distribution copy
```

## Run the site locally

The navbar is loaded with `fetch()`. Some browsers block this from a `file://` address. Start a simple local server:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in a browser.

## Customize

- **Colors and fonts:** change the CSS variables at the top of `style.css`.
- **Navigation:** edit `navbar.html` and the mobile menu block in each page.
- **Projects:** edit the cards and the modals in `projects.html` and `index.html`.
- **Experience:** add or change items in the `.exp-timeline` list in `experience.html`.
- **Stack:** add items to the right `.stack-category` in `stack.html`.

To keep the pages consistent, change the same content in `index.html` as well. The home page shows a short version of each section.

## Deploy

Any static host works, for example GitHub Pages, Netlify or Vercel. Upload all files and folders. No install or build command is needed.

## License

© 2026 Joshua Mateo. All rights reserved.
