# Saviour Kente Ventures

**Authentic Ghanaian Kente Cloth from Bonwire, Kumasi**

A modern, premium e-commerce storefront for Saviour Kente Ventures — a dealer of authentic hand-woven kente cloth, accessories, and cultural wares direct from the historic weaving town of Bonwire in the Ashanti Region of Ghana.

![Hero Preview](assets/hero-kente.png)

---

## Features

### Shopping Experience
- **Product Catalog** — 10 curated products across 4 categories (Kente Cloth, Accessories, Cultural Wares, Custom Orders)
- **Category Filtering** — Filter products by type with animated transitions
- **Quick View Modal** — Detailed product view with description, pricing, and wholesale rates
- **Persistent Cart** — Cart state saved to `localStorage`, survives page refreshes
- **WhatsApp Ordering** — Cart checkout generates a pre-formatted WhatsApp message with full order summary

### Design & UX
- **Dark Theme** — Premium dark UI with gold accent palette inspired by kente symbolism
- **Scroll Animations** — Reveal-on-scroll effects with staggered timing for product grids
- **Animated Kente Border** — Decorative CSS-only woven pattern border
- **Gold Shimmer Text** — Animated gradient text effect on hero heading
- **Mobile-First Responsive** — Fully responsive across all breakpoints (480px / 768px / 1024px)
- **Page Loader** — Branded loading screen with progress bar

### SEO & Performance
- **Structured Data** — JSON-LD `LocalBusiness` schema with product catalog
- **Open Graph & Twitter Cards** — Rich social media previews
- **Geo Meta Tags** — Local SEO with coordinates for Bonwire, Kumasi
- **Canonical URL** — Prevents duplicate content indexing
- **Lazy Loading** — Images and map iframe use native `loading="lazy"`
- **Font Optimization** — `display=swap` prevents flash of invisible text, `preconnect` for Google Fonts
- **Semantic HTML** — Proper use of `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`
- **Accessibility** — Keyboard `focus-visible` indicators, ARIA labels on interactive elements

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Markup | HTML5 (semantic) |
| Styling | Vanilla CSS with custom properties (design tokens) |
| Logic | Vanilla JavaScript (ES6+, no dependencies) |
| Fonts | Google Fonts (Playfair Display, Inter) |
| Icons | Inline SVGs |
| Ordering | WhatsApp Business API (deep links) |
| Storage | `localStorage` for cart persistence |

**Zero dependencies. No build step. No framework.**

---

## Project Structure

```
kente/
├── index.html              # Single-page application entry
├── README.md
├── css/
│   ├── index.css           # Design tokens, reset, utilities
│   ├── animations.css      # Keyframes, scroll reveal classes, loader
│   └── components.css      # All component styles + responsive breakpoints
├── js/
│   ├── main.js             # Init, scroll effects, mobile nav, counters
│   ├── store.js            # Product data, rendering, filters, quick view
│   └── cart.js             # Cart state, localStorage persistence, WhatsApp checkout
└── assets/
    ├── hero-kente.png       # Hero background image
    ├── product-*.png        # Product images (11 files)
    └── ...
```

---

## Getting Started

No build tools required. Just open the file or serve it locally:

```bash
# Option 1: Open directly
open index.html

# Option 2: Local server (recommended for proper asset loading)
python3 -m http.server 8000
# Then visit http://localhost:8000

# Option 3: VS Code Live Server
# Install the "Live Server" extension and click "Go Live"
```

---

## Customization

### Adding Products

Edit the `PRODUCTS` array in `js/store.js`:

```js
{
  id: 'unique-id',
  name: 'Product Name',
  category: 'kente-cloth',       // Must match a CATEGORIES id
  price: 500,
  wholesalePrice: 400,
  image: 'assets/your-image.png',
  badge: 'bestseller',           // 'bestseller' | 'wholesale' | 'new' | null
  description: 'Product description text.',
  details: 'Size, material, and other specs'
}
```

### Adding Categories

Add to the `CATEGORIES` array in `js/store.js`:

```js
{ id: 'your-category', label: 'Display Name' }
```

### Changing WhatsApp Number

Search and replace `233262583840` across:
- `js/store.js` (line 148)
- `js/cart.js` (checkout function)
- `index.html` (hero CTA, floating button, contact section)

### Design Tokens

All colors, spacing, typography, and shadows are defined as CSS custom properties in `css/index.css` under `:root`. Change the palette there to retheme the entire site.

---

## Color Palette

Derived from traditional kente cloth symbolism:

| Token | Hex | Meaning |
|-------|-----|---------|
| Gold (`--gold-400`) | `#D4A843` | Royalty, wealth, high status |
| Green (`--green-500`) | `#2D5016` | Renewal, harvest, growth |
| Black (`--black-900`) | `#0A0A0A` | Maturity, ancestral energy |
| Red (`--red-500`) | `#8B2500` | Sacrifice, spiritual strength |
| Blue (`--blue-400`) | `#2E86AB` | Peace, harmony, love |

---

## Contact

- **WhatsApp:** [+233 26 258 3840](https://wa.me/233262583840)
- **Phone:** [+233 59 577 3920](tel:+233595773920)
- **Instagram:** [@saviour_kente_ventures](https://www.instagram.com/saviour_kente_ventures/)
- **TikTok:** [@saviour.kente.ven8](https://www.tiktok.com/@saviour.kente.ven8)
- **Location:** Bonwire, Kumasi, Ashanti Region, Ghana

---

## License

All rights reserved. &copy; 2026 Saviour Kente Ventures.
# saviourkente
