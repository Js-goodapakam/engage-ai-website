# Engage AI — Business Technology Website

**Smart Solutions. Stronger Businesses.**

Engage AI brings CRM, business automation, customer communication, AI and digital services together to help businesses work smarter and grow with confidence.

**Company:** Engagehubs Technologies Private Limited  
**Brand:** Engage AI  
**Website:** https://engageai.co.in  
**Repository:** https://github.com/Js-goodapakam/engage-ai-website

## Features

- Responsive marketing website and navigation
- Solution pages for CRM, automation, communication, AI and digital transformation
- Digital services covering branding, website development and SEO
- Industry and company information pages
- Contact form with Formspree submission
- Engage AI website assistant with guided, predefined responses
- Privacy policy and terms pages

## Technology

- React 18 and TypeScript
- Vite 5
- Tailwind CSS
- React Router
- Framer Motion
- Cloudflare Pages-compatible static build

## Local development

Requirements: Node.js 20 or later and npm.

```bash
git clone https://github.com/Js-goodapakam/engage-ai-website.git
cd engage-ai-website
npm ci
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The production output is generated in `dist/`.

## Cloudflare Pages

The repository includes a Wrangler configuration for serving the `dist` directory as a single-page application.

For a Cloudflare Pages Git integration, use:

- **Production branch:** `main`
- **Build command:** `npm run build`
- **Build output directory:** `dist`

The GitHub Actions workflow validates pull requests and pushes by installing dependencies and running the production build. It does not itself deploy to Cloudflare.

## Company

Engage AI is the brand of **Engagehubs Technologies Private Limited**.

For general enquiries: [hello@engageai.co.in](mailto:hello@engageai.co.in)
