# SLUSHIO
# 🥤 SLUSHIO — Refresh Reimagined

A fully animated, single-page slush-drink brand experience built with **plain HTML, CSS, and JavaScript** — no frameworks, no build tools, no dependencies.
---

## ✨ Features

- **Live flavor switcher** — recolors the entire site's accent palette, hero can, and product showcase in real time
- **Interactive recipe builder** — mix a base flavor, boost, and rim to generate a custom drink preview
- **Working shopping cart** — add products, see live totals, and walk through a simulated checkout confirmation
- **Scroll-driven animations** — staggered section reveals, an animated sustainability progress ring, and a rewards points counter
- **Custom cursor + magnetic buttons** — small interaction details that respond to mouse movement
- **Glassmorphism UI** with a signature easing curve applied consistently across transitions
- **Fully responsive**, down to mobile, with a collapsible nav menu
- **Accessible defaults** — visible focus states and full `prefers-reduced-motion` support

## 🛠 Tech Stack

- HTML5
- CSS3 (custom properties, Grid, Flexbox, keyframe animation)
- Vanilla JavaScript (no libraries or frameworks)
- [Fredoka](https://fonts.google.com/specimen/Fredoka), [Manrope](https://fonts.google.com/specimen/Manrope), and [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) via Google Fonts

## 📁 Project Structure

```
slushio/
├── index.html      # Markup for all sections (Home, Flavors, Ingredients,
│                   #   Sustainability, Recipes, Store, Rewards, Contact)
├── style.css       # Design tokens, layout, and all animations
├── script.js       # Flavor switching, cart logic, scroll reveals, interactions
└── README.md
```

## 🚀 Running Locally

No build step required — it's static files.

```bash
git clone https://github.com/YOUR-USERNAME/slushio.git
cd slushio
```

Then just open `index.html` in your browser, or serve it locally:

```bash
python3 -m http.server 8000
# visit http://localhost:8000
```

## 📝 Notes

This is a front-end showcase, not a production e-commerce app:
- The shopping cart and checkout flow are simulated client-side (no payment processing or backend)
- The store locator uses static sample data
- The contact form does not send real messages

## 📄 License

Free to use for learning or portfolio purposes.
