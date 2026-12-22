# Ananta One

Premium agency website for **Ananta One** — custom software development, integrations, CRM, WordPress, and ecommerce (including the Collection Tree Shopify app).

## Tech Stack

- React 18+
- Vite
- JavaScript (JSX)
- Tailwind CSS v4
- Framer Motion
- Lucide React
- React Scroll
- clsx + tailwind-merge (shadcn-style utilities)

## Getting Started

```bash
# Install dependencies
npm install

# Build for production
npm run build

# Preview production build (static only — no enquiry API)
npm run preview

# Lint
npm run lint

# Format
npm run format
```

## Local development

`netlify.toml` is **production config only** — you do not need to edit it for local work.

### UI only (fastest)

Routes, layout, animations — **no email / enquiry API**.

```bash
npm run dev
```

Open **http://localhost:5173** (React Router paths like `/shopify/collection-tree` work).

### Full site locally (enquiry form + Netlify Functions)

1. Copy `.env.example` → `.env` and set `RESEND_API_KEY`, `ENQUIRY_FROM_EMAIL`, `ENQUIRY_TO_EMAIL`.
2. Run:

```bash
npm run dev:netlify
```

Open **http://localhost:8888** — same behaviour as production (`/api/enquiry` → `send-enquiry`).

Optional: run `npm run dev` on **5173** in a second terminal **and** `npm run dev:netlify` on **8888**; Vite proxies `/api/enquiry` to Netlify Dev so you can use 5173 with a working form.

### Before deploy

```bash
npm run build
```

Push to GitHub; Netlify runs `npm run build` and publishes `dist` using existing `netlify.toml`.

## Deployment (Netlify)

1. Connect this GitHub repo to [Netlify](https://www.netlify.com)
2. Build command: `npm run build` — publish directory: `dist` (already in `netlify.toml`)
3. Set environment variables: `RESEND_API_KEY`, `ENQUIRY_FROM_EMAIL`, `ENQUIRY_TO_EMAIL`
4. Deploy on push to `main`

## Project Structure

```
src/
├── assets/
│   ├── images/          # Product images (replace placeholders)
│   └── logos/           # Brand logo (replace placeholder)
├── components/
│   ├── layout/          # Navbar, Footer
│   ├── sections/        # Page sections
│   └── ui/              # Reusable UI components
├── constants/           # Theme, links
├── data/                # Content data files
├── hooks/               # Custom React hooks
├── lib/                 # Utilities (cn helper)
├── styles/              # Global CSS
├── App.jsx
└── main.jsx
```

## Replacing Placeholder Assets

Replace these files with your final assets:

- `src/assets/logos/ananta-logo.svg` (or update import to `.png`)
- `src/assets/images/collection-tree.svg`
- `src/assets/images/store-radar.svg`

## License

Private — Ananta One
