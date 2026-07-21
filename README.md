# Classic Design's — Portfolio Website

A **production-grade, fully animated business portfolio website** for **Classic Design's** — a computerized embroidery and laser services studio based in **Karur, Tamil Nadu, India**.

## ✨ Features

- 🎨 Editorial "quiet luxury" design system (ivory + charcoal + champagne gold + taupe)
- 🌀 Rich animations via Framer Motion with `prefers-reduced-motion` support
- 📱 Fully responsive — mobile, tablet, and desktop
- 🧭 Sticky navbar with active-section highlighting and animated mobile menu
- 📬 Contact form with configurable endpoint (Node API or a static form service)
- 🗺️ Google Maps link for the Karur location
- 💬 Floating WhatsApp button + Back-to-top control
- ⚡ React.lazy + Suspense code splitting
- 🎯 SEO-optimized with meta tags and LocalBusiness structured data

## 🏗️ Tech Stack

| Layer     | Technologies                                                            |
|-----------|-------------------------------------------------------------------------|
| Frontend  | React 18, TypeScript, Vite, TailwindCSS, Framer Motion, React Router   |
| Backend   | Node.js, Express, TypeScript, Nodemailer, express-validator             |
| Tooling   | tsx (dev server), concurrently, PostCSS, Autoprefixer                   |

## 📁 Project Structure

```
classic-designs/
├── client/                    # React frontend
│   ├── src/
│   │   ├── components/        # All page sections
│   │   ├── hooks/             # useReducedMotion
│   │   ├── pages/             # NotFound (404)
│   │   ├── App.tsx            # Main app with routing
│   │   ├── main.tsx           # React entry point
│   │   └── index.css          # Global styles + Tailwind
│   ├── tailwind.config.ts     # Custom design system
│   └── vite.config.ts         # Vite config with API proxy
├── server/                    # Express backend
│   └── src/
│       ├── index.ts           # Server entry
│       ├── routes/contact.ts  # POST /api/contact
│       ├── middleware/        # Validation
│       └── types/             # TypeScript types
├── package.json               # Root scripts
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ and **npm** 9+

### Installation

```bash
# Clone and enter the project
cd classic-designs

# Install root dependencies
npm install

# Install client and server dependencies
npm run install:all
```

### Development

```bash
# Run both client (port 5173) and server (port 3001) concurrently
npm run dev
```

Visit **http://localhost:5173** in your browser.

### Production Build

```bash
npm run build       # Builds the client
npm run start       # Starts the server (serves the API)
```

## ⚙️ Environment Variables

**Server** — create a `server/.env` file:

```env
PORT=3001

# Comma-separated list of origins allowed to call the API (production frontend URL)
CORS_ORIGIN=http://localhost:5173

# Optional SMTP config for contact form emails
SMTP_HOST=smtp.gmail.com
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
CONTACT_EMAIL=classicdesignskrr@gmail.com
```

> If SMTP is not configured, contact form submissions are logged to the console.

**Client** — optional `client/.env` (see `client/.env.example`):

```env
# Where the contact form submits. Unset → FormSubmit delivers to classicdesignskrr@gmail.com.
# Override for a self-hosted API or a hashed FormSubmit endpoint:
# VITE_CONTACT_ENDPOINT=/api/contact
```

## 📬 Contact form

By default the form is wired to **[FormSubmit](https://formsubmit.co)** and delivers every
enquiry straight to **classicdesignskrr@gmail.com** — no server or account required.

> **One-time activation:** the *first* enquiry submitted from the live site triggers a
> confirmation email from FormSubmit to that inbox. Click the link in it once, and all future
> enquiries arrive automatically. (Tip: after activating, FormSubmit gives you a hashed URL —
> set `VITE_CONTACT_ENDPOINT` to it to keep the raw email address out of the page source.)

## 🚢 Deployment

This is a portfolio-scale site, so the lightest, cheapest, zero-maintenance setup is recommended:

1. **Host the frontend as a static build** on **Netlify** or **Vercel**:
   ```bash
   npm run build      # outputs client/dist
   ```
   Deploy `client/dist`. SPA routing is already handled by `client/public/_redirects`
   (Netlify) and `client/vercel.json` (Vercel).
2. **The contact form already works** via FormSubmit (see above) — just activate it once.
3. *(Alternative)* To run the included Node API instead, deploy `server/` to a Node host
   (Render/Railway/VPS), set `CORS_ORIGIN` to your frontend URL and the SMTP vars, and set
   `VITE_CONTACT_ENDPOINT=/api/contact` before building the client.

> **Note:** `npm audit` reports one remaining *dev-only* advisory (esbuild in the Vite dev
> server). It does not affect the production static build; upgrading means a major Vite bump,
> deferred to avoid destabilising the build.

## 🎨 Design System

| Token        | Value       | Usage                                   |
|--------------|-------------|-----------------------------------------|
| Charcoal     | `#1A1A1A`   | Dark sections, headings, body text      |
| Ivory        | `#FAF9F6`   | Primary background                      |
| Ivory Dark   | `#F2EFE9`   | Image placeholders, subtle fills        |
| Taupe        | `#9C958A`   | Secondary text, hairlines, accents      |
| Taupe Light  | `#D1CCC5`   | Muted text on dark                      |
| Gold         | `#C5A880`   | Champagne accent (logo, 404 motif)      |

**Fonts:** Cormorant Garamond (display), Inter (body) — loaded via Google Fonts.

## 📄 License

© 2025 Classic Design's. All rights reserved.
