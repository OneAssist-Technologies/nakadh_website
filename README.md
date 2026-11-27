# Nakadh Capital Facilitation Website

A modern, production-grade Next.js 15 application built with TypeScript, modular architecture, and static site export (`output: 'export'`). The design has been updated to match the latest layout and structure while retaining the **classic Midnight Navy & Platinum Silver theme** (with green and gold colors completely eliminated).

---

## 🎨 Theme & Palette (Blue & Silver Corporate)

- **Dark Tones**: Midnight Navy (`#06172d`), Deep Forest Navy (`#03101f`), Royal Blue (`#0b2545`), Steel (`#183653`).
- **Silver / Platinum Accents**: Silver (`#c5cbd3`), Silver-white (`#e8ebef`), Muted Steel Silver (`#8d9baa`), with high-refinement silver gradients (`linear-gradient(135deg, #aeb7c2, #ffffff, #c5cbd3)`).
- **Light Surfaces**: Cool white (`#f5f6f8`), Soft grey (`#eef0f3`), Crisp white (`#ffffff`).
- **Typography**: Playfair Display (Serif headings), Cormorant Garamond (editorial accents & quotes), Inter (clean body text and UI labels).
- **Zero Green / Zero Gold**: All gold/champagne/forest green references from the source bundle have been re-mapped to the midnight blue and silver platinum visual language.

---

## 🚀 Key Features & Components

1. **Exact Layout & Visual Structure**:
   - **Hero Section**: Tower backdrop image with linear-radial gradient, concentric orbital rings (`Rings`), italicized shimmer headline, and multi-layered spinning `Emblem`.
   - **Stats Band**: Animated `CountUp` numbers (₹5,000 Cr+ Capital Arranged, 50+ Businesses Funded, 8+ Sectors Served).
   - **About Section**: Offset silver-framed boardroom photography (`FramedPhoto`) and rich corporate narrative.
   - **Service Cards**: 3 interactive cards with subtle background photography (`tower.jpg`, `trading.jpg`, `boardroom.jpg`), custom service icons, checkmark items, and deep-link navigation.
   - **The Nakadh Difference**: Zig-zag grid featuring giant silver-gradient numerals (`01`, `02`, `03`, `04`) and paired photography.
   - **Approach Timeline**: Alternating 4-stage vertical timeline with glowing step badges and central gradient divider.
   - **Industries We Serve**: 9 photography-backed sector cards with hover zoom and requirement tags.
   - **Funding Stages**: 3 interactive stage cards with custom SVG flow diagrams (`FlowGraphic`).
   - **FAQ Knowledge Base**: Real-time search and category filtering with smooth accordion dropdowns.
   - **Contact & Enquiry Form**: Client-side validated form (+91 Indian mobile regex, email format, select, message) with interactive feedback and modal dialog.
   - **Full Inner Pages**: Dedicated routes for `/about/`, `/services/`, `/why-nakadh/`, `/industries/`, `/faqs/`, `/contact/`, `/privacy-policy/`, `/terms/`, and `/disclaimer/`.

---

## 📁 Project Structure

```text
nakadh_website/
├── out/                              # Generated production static export (HTML, CSS, JS, assets)
│   ├── index.html                    # Home Page
│   ├── about/index.html              # About Us Page
│   ├── services/index.html           # Services Page
│   ├── why-nakadh/index.html         # Why Nakadh Page
│   ├── industries/index.html         # Industries Page
│   ├── faqs/index.html               # FAQs Page
│   ├── contact/index.html            # Contact Page
│   ├── privacy-policy/index.html     # Privacy Policy
│   ├── terms/index.html              # Terms & Conditions
│   ├── disclaimer/index.html         # Disclaimer
│   ├── 404.html                      # 404 Not Found Page
│   └── img/                          # High-resolution optimized photography
│       ├── boardroom.jpg
│       ├── corporate.jpg
│       ├── epc.jpg
│       ├── infrastructure.jpg
│       ├── logistics.jpg
│       ├── logo.png
│       ├── manufacturing.jpg
│       ├── sme.jpg
│       ├── technology.jpg
│       ├── tower.jpg
│       ├── trade.jpg
│       └── trading.jpg
├── public/                           # Static assets served at root
│   ├── favicon.png
│   ├── img/                          # Source images
│   └── nakadh-logo.png
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── layout.tsx                # Root layout with Header, Footer, Modal, BackToTop
│   │   ├── globals.css               # Design system tokens and Tailwind styles
│   │   ├── page.tsx                  # Home Page
│   │   ├── about/page.tsx            # About Us Page
│   │   ├── services/page.tsx         # Services Page
│   │   ├── why-nakadh/page.tsx       # Why Nakadh Page
│   │   ├── industries/page.tsx       # Industries Page
│   │   ├── faqs/page.tsx             # FAQs Page
│   │   ├── contact/page.tsx          # Contact Page
│   │   ├── privacy-policy/page.tsx   # Legal: Privacy Policy
│   │   ├── terms/page.tsx            # Legal: Terms & Conditions
│   │   └── disclaimer/page.tsx       # Legal: Disclaimer
│   ├── components/
│   │   ├── blocks/
│   │   │   └── index.tsx             # StatsBand, IndustryCard, Accordion, Timeline, FlowGraphic, ServiceCard
│   │   ├── context/
│   │   │   └── ModalContext.tsx      # Global modal state management
│   │   ├── forms/
│   │   │   ├── EnquiryForm.tsx       # Validated client enquiry form
│   │   │   └── EnquiryModal.tsx      # Accessible enquiry pop-up dialog
│   │   ├── layout/
│   │   │   ├── Header.tsx            # Fixed glass navbar with services dropdown
│   │   │   ├── Footer.tsx            # Comprehensive multi-column footer
│   │   │   ├── PageHero.tsx          # Reusable inner page hero
│   │   │   ├── CtaBand.tsx           # Reusable call-to-action banner
│   │   │   └── BackToTop.tsx         # Floating scroll button
│   │   └── ui/
│   │       └── index.tsx             # Icon, Reveal, Rings, Glow, Button, Eyebrow, SectionHead, Section, CountUp, Photo, FramedPhoto, Emblem
│   ├── data/
│   │   └── content.ts                # Structured content for stats, services, why, steps, industries, FAQs, legal
│   └── types/
│       └── index.ts                  # TypeScript interfaces
├── next.config.ts                    # Static export configuration (output: 'export')
├── postcss.config.mjs                # PostCSS Tailwind config
├── tsconfig.json                     # TypeScript path aliases
└── package.json                      # Scripts and dependencies
```

---

## 🛠️ Commands

- **Development Server**:
  ```bash
  npm run dev
  ```
  Runs at [http://localhost:3000](http://localhost:3000).

- **Static Site Build & Export**:
  ```bash
  npm run build
  ```
  Exports static production files to the `out/` directory.

- **Serve / Preview Static Build**:
  ```bash
  npx serve out
  ```
