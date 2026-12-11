# Nazrin Azimzada — Portfolio

SITE 1101 Project 4

**Live site:** https://nezlineee.github.io/nazimzada27226/

A responsive personal portfolio with a pink pastel fantasy-village visual theme. It introduces Nazrin, shares academic and personal interests, and presents course projects.

## Pages

- **Home (`index.html`)** — Introduction, profile photo, education, hobbies, and links to the other pages.
- **About (`about.html`)** — Biography and an interactive three-level journey game with character selection.
- **Projects (`projects.html`)** — Three course projects, each with a YouTube video link, project photos, and a fun fact.

All pages share the same navigation, visual style, and footer.

## Tools and technologies

- HTML5 for page structure and content
- CSS3 for styling, responsive layouts, and animations
- Vanilla JavaScript for page interactions and the About-page game
- HTML Canvas for rendering the interactive game

The site does not require a framework, package manager, or build step.

## Folder structure

```text
.
├── index.html
├── about.html
├── projects.html
├── README.md
├── css/
│   └── styles.css
├── js/
│   ├── about-game.js
│   └── background.js
└── assets/
    └── images/
        ├── nazrin.jpg
        ├── wp1.jpeg
        ├── wp21.jpeg
        ├── wp22.jpeg
        └── wp3.jpeg
```

`background.js` provides shared background behavior, and `about-game.js` powers the About-page journey game.

## Run locally

1. Download or clone the repository.
2. Open `index.html` in a modern web browser.

Alternatively, serve the repository root with a local static web server (for example, the VS Code Live Server extension) and open its local URL. No compilation or installation step is needed. An internet connection is required to load the remote YouTube thumbnails and external social/video links.
