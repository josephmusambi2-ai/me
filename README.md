# EEWM — Eternal Excellencies Women Ministry

> *"A Joy of Many Generations"* — Isaiah 60:15

A faith-based women discipleship and empowerment movement founded by **Dr. Jane Mwikali Makau**, based at Kingdom Envoys Ministries, Kenya. The ministry is interdenominational in nature and gathers every 2nd Saturday from 1:00 PM to 5:00 PM.

---

## 🌐 About This Website

This is the official EEWM website — a static, multi-page site built with plain HTML, CSS, and JavaScript (no frameworks or build tools). It is designed to be hosted on **GitHub Pages** with zero configuration.

The site serves as the ministry's digital home: sharing its story, events, sermons, resources, books, and providing a pathway for women to join the community.

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Markup | HTML5 (semantic) |
| Styling | CSS3 (custom properties, grid, flexbox) |
| Interactivity | Vanilla JavaScript (ES6+) |
| Fonts | Google Fonts — Cormorant Garamond, Raleway |
| Hosting | GitHub Pages |
| Frameworks | **None** |

---

## 📁 Folder Structure

```
eewm/
├── index.html        — Homepage (hero, pillars, founder spotlight, testimonials)
├── about.html        — Ministry story, vision & mission, leadership team
├── events.html       — Upcoming events, sermons & messages, photo gallery
├── bookstore.html    — Books by Dr. Jane, resource packs, WhatsApp ordering
├── join.html         — How to join, membership form, WhatsApp community
├── contact.html      — Contact form, ministry details, map placeholder
├── style.css         — Global design system (variables, components, layout)
├── script.js         — All JavaScript (navbar, scroll-reveal, gallery, forms)
├── README.md         — This file
└── images/           — Placeholder folder for real photography (see below)
```

---

## 📄 Pages Overview

| Page | Description |
|------|-------------|
| `index.html` | Full homepage with hero, stats, 7 pillars, founder section, testimonials, and CTA |
| `about.html` | Ministry background, vision & mission cards, Dr. Jane's full profile, leadership team |
| `events.html` | Upcoming event cards, sermon/message library, photo gallery grid |
| `bookstore.html` | Featured book, books grid, audio & devotional resources, WhatsApp order flow |
| `join.html` | Why join, 3-step process, membership registration form, WhatsApp community CTA |
| `contact.html` | Contact cards, enquiry form, ministry sidebar, animated map placeholder |

---

## 🎨 Design System

### Colours

| Name | Hex | Usage |
|------|-----|-------|
| Deep Navy | `#0D1B3E` | Primary background, headings |
| Navy | `#0F2347` | Section backgrounds |
| Navy Light | `#1A3A6B` | Accents, image overlays |
| Rich Gold | `#C9A84C` | Primary accent, CTAs, highlights |
| Ivory | `#FAF6EE` | Light backgrounds, body text on dark |
| Cream | `#F4EFE4` | Alternating light sections |

### Typography

| Role | Font | Weights |
|------|------|---------|
| Display / Headings | Cormorant Garamond | 300, 400, 500, 600, 700 |
| Body / UI | Raleway | 300, 400, 500, 600, 700 |
| Italic / Accent | Cormorant (italic) | 300, 400 |

### Animations

- `.reveal` — Scroll-triggered fade-in (managed by `script.js` IntersectionObserver)
- `.reveal-delay-1/2/3` — Staggered reveal delays for grouped elements
- Hero shimmer particles — Gold dust effect injected into `.hero-shimmer` by JS
- `fadeInUp` — CSS keyframe used on hero content load

---

## 🚀 Deploying to GitHub Pages

### Step 1 — Create a GitHub repository

```bash
# Create a new repo on github.com, then:
git init
git remote add origin https://github.com/YOUR_USERNAME/eewm.git
```

### Step 2 — Push the project

```bash
git add .
git commit -m "Initial commit — EEWM website"
git branch -M main
git push -u origin main
```

### Step 3 — Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** → **Pages** (left sidebar)
3. Under **Source**, select `Deploy from a branch`
4. Set branch to **`main`** and folder to **`/ (root)`**
5. Click **Save**

Your site will be live at:
```
https://YOUR_USERNAME.github.io/eewm/
```

> **Note:** GitHub Pages may take 1–3 minutes to go live after the first push. Subsequent updates deploy automatically on every push to `main`.

---

## 🖼 Images

All image placeholders throughout the site are currently rendered as styled `div` elements (class: `.img-placeholder`) with gradient backgrounds. To replace them with real photos:

1. Add your image files to the `/images/` folder (`.jpg` or `.webp` recommended for performance)
2. Replace the placeholder `div` with an `<img>` tag, for example:

```html
<!-- Before -->
<div class="img-placeholder" aria-hidden="true"></div>

<!-- After -->
<img
  src="images/dr-jane-makau.jpg"
  alt="Dr. Jane Mwikali Makau, Founder and President of EEWM"
  class="founder-img"
  loading="lazy"
/>
```

### Recommended images to source

| Placeholder location | Suggested photo |
|---------------------|----------------|
| Hero background (`index.html`) | Ministry gathering or worship moment |
| Founder spotlight (`index.html`, `about.html`) | Dr. Jane Mwikali Makau — portrait |
| About strip (`index.html`) | Women in community/fellowship |
| Leadership — Annie Mwende | Headshot |
| Leadership — Josephine Lwangu | Headshot |
| Events gallery (6 images) | Ministry event photos |
| Featured book (`bookstore.html`) | Book cover — "You Were Made for Majestic Flourishing" |
| Bookstore grid (3 books) | Book covers for each title |

> **Tip:** Compress all images before uploading. Use [Squoosh](https://squoosh.app) or [TinyPNG](https://tinypng.com) to keep file sizes under 200 KB per image for fast load times.

---

## 📬 Forms & WhatsApp Integration

Contact and membership forms use `action="#"` (no backend). To make them functional:

- **Email submissions:** Connect a service like [Formspree](https://formspree.io) or [Netlify Forms](https://www.netlify.com/products/forms/) and update the `action` attribute
- **WhatsApp links:** All `href="https://wa.me/254700000000"` placeholders should be updated to the ministry's real WhatsApp number

---

## 👥 Credits

Designed and developed for:

**Eternal Excellencies Women Ministry (EEWM)**
Founded by Dr. Jane Mwikali Makau
Kingdom Envoys Ministries, Kenya

---

## 📜 License

© 2025 Eternal Excellencies Women Ministry. **All rights reserved.**

This website and its contents — including design, code, copy, and assets — are the intellectual property of EEWM and Dr. Jane Mwikali Makau. Reproduction or redistribution in any form without express written permission is prohibited.
