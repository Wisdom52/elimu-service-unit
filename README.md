# Elimu Service Unit — Official Website

A clean, fast, fully responsive static website for **Elimu Service Unit** — a team of developers, designers and technicians based in Malindi, Kenya, building websites, mobile apps, and custom software for schools, organisations, and businesses.

---

## 🌐 Live Pages

| File | Page |
|---|---|
| `index.html` | **Home** — Hero slideshow, service cards, trusted partners, testimonials |
| `services.html` | **Services & Pricing** — Package breakdowns, proof of work, testimonials |
| `about.html` | **About Us** — Team, values, "Let's Collaborate" CTA |
| `contact.html` | **Contact** — Details, socials, quote/message form, map |
| `privacy.html` | Privacy Policy |
| `terms.html` | Terms & Conditions |

---

## 🛠️ Tech Stack

- **Pure HTML5 / CSS3 / Vanilla JavaScript** — no frameworks, no build step
- **Google Fonts** — Lato (400, 700, 900)
- **Fully responsive** — mobile-first grid, hamburger nav, fluid images
- **Accessible** — semantic landmarks, `aria-*` labels, skip-to-content link

---

## 📁 Project Structure

```
elimu-site/
├── index.html
├── about.html
├── services.html
├── contact.html
├── privacy.html
├── terms.html
├── README.md
└── assets/
    ├── css/
    │   └── style.css          # All styles — brand tokens, layout, components
    ├── js/
    │   ├── config.js          # ← Edit phone, email, WhatsApp, socials here
    │   └── main.js            # Hero slideshow, scroll reveal, testimonials
    └── img/
        ├── logo.png
        ├── logo-white.png
        ├── partners/          # Partner logos (Commundo, Muyeye VTC, Cisco, etc.)
        └── *.jpg              # Hero & section photos
```

---

## ✏️ Before Going Live — Fill in Real Content

Search the HTML files for `TODO` to find every placeholder. Key items:

1. **`assets/js/config.js`** — Set your real phone number, WhatsApp number, email, P.O. Box, location, and social media links. These auto-update on every page.
2. **Contact form** — By default opens the visitor's email app. For direct submissions, create a free form at [formspree.io](https://formspree.io) and paste the endpoint into `formEndpoint` in `config.js`.
3. **Testimonials** (`index.html`, `services.html`) — Replace the `[Testimonial from …]` placeholder text with real client quotes.
4. **Proof of work** (`services.html`) — Replace project names, descriptions, images, and add live project URLs.
5. **Team** (`about.html`) — Add team member names, roles, skills, and photos to `assets/img/team/`.
6. **Roka VTC logo** (`index.html`) — Add the logo file to `assets/img/partners/` when available.
7. **Map** (`contact.html`) — Replace the iframe placeholder with your Google Maps embed code.

---

## 🎨 Brand

| Token | Value |
|---|---|
| Primary | `#9a3232` (deep red) |
| Secondary | `#7ba3b4` (steel blue) |
| Accent | `#ffffff` |
| Font | Lato — Google Fonts |

Edit the `:root` block at the top of `assets/css/style.css` to change any brand colours.

---

## 🚀 Deployment

This is a **zero-build static site** — just upload the `elimu-site/` folder to any host:

- **GitHub Pages** — point Pages to the `/elimu-site` folder (or move contents to root)
- **Netlify / Vercel** — drag and drop the `elimu-site/` folder
- **cPanel / Shared hosting** — upload via FTP into `public_html/`

---

## 🤝 Trusted Partners

- Commundo
- Muyeye Vocational Training College
- Roka Vocational Training College
- Malindi Probation Office
- Cisco Networking Academy

---

## 📞 Contact

**Elimu Service Unit**
- 📱 0700 875 540
- 📧 thecentre@elimu.ca
- 📍 Next to IEBC, off Malindi Stage Road, near Malindi General Hospital
- 📮 P.O. Box 0000-80200, Malindi

---

*© 2026 Elimu Service Unit. All rights reserved.*
