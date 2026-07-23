# Concordia Gardens

Concordia Gardens is a static, multi-page nonprofit website built with HTML5, Bootstrap 5, and lightweight vanilla JavaScript. The project is designed to preserve the existing visual identity while improving maintainability, accessibility, SEO, and performance.

## Project overview

This repository contains the full public-facing website for the organization, including:

- A homepage with program highlights, testimonials, and calls to action
- Volunteer, donate, and contact landing pages
- Event, gallery, and news pages for community updates
- Shared styling and behavior delivered through a single optimized stylesheet and shared script

## Tech stack

- HTML5 semantic markup
- Bootstrap 5 via CDN
- Vanilla JavaScript for progressive enhancement
- CSS customizations scoped to a shared stylesheet
- External image and media assets loaded lazily where appropriate

## Local development

Because the site is static, you can preview it with any simple local web server.

### Option 1: Python

```bash
cd /workspaces/concordiagardens
python3 -m http.server 8000
```

Then visit:

- http://127.0.0.1:8000/

### Option 2: VS Code live preview

Open any HTML page directly in VS Code or use an extension such as Live Server for a browser preview.

## Project structure

```text
.
├── index.html              # Home page
├── volunteer.html          # Volunteer page
├── donate.html             # Donate page
├── contact.html            # Contact page
├── events.html             # Events page
├── gallery.html            # Gallery page
├── news.html               # News page
├── single-news.html        # Individual story page
├── styles.css              # Shared site stylesheet
├── script.js               # Shared behavior and enhancement logic
├── assets/
│   ├── css/                # Legacy asset folder
│   ├── images/             # Static imagery
│   ├── js/                 # Page-specific scripts
│   └── videos/
└── README.md               # Project documentation
```

## Quality improvements included

- Consistent premium footer markup across pages
- Improved meta title and description coverage for SEO
- Semantic HTML structure and accessible form labeling
- Reduced-motion support for better accessibility
- Shared script behavior for newsletter handling, navbar state, and back-to-top navigation
- Lazy-loading and explicit image dimensions for better layout stability
- HTML validation clean-up and duplication removal

## Notes for maintainers

- Prefer updating shared styles in [styles.css](styles.css) rather than duplicating them in page-level markup.
- Keep page-specific script behavior in the relevant file under [assets/js](assets/js).
- Preserve the existing design language; new changes should be quality and maintainability focused.

## Validation

The site has been checked with an HTML validator and the current static page set returns clean results.
