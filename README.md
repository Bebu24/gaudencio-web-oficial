# Gaudencio Rodríguez

Website for a psychologist and author: services, books, articles and a form to request talks. In Spanish.

[gaudenciorodriguez.com](https://www.gaudenciorodriguez.com)

## What it includes

- Pages for services, content, books, reading and contact.
- A request form that sends email through Resend, with length limits, HTML escaping and a hidden field against bots.
- Book orders by email. A Stripe Checkout endpoint is written (`src/app/api/solicitud`) but the site does not use it yet.
- Security headers on every page.

## Run it

```bash
npm install
npm run dev
```

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Sends the form |
| `RESEND_FROM_EMAIL` | Sender, on a domain verified in Resend |
| `CONTACT_TO_EMAIL` | Recipient |
| `STRIPE_SECRET_KEY` | Checkout endpoint |
| `NEXT_PUBLIC_URL` | Public address of the site |

`npm run deploy` builds with OpenNext and deploys to Cloudflare Workers.

## Stack

Next.js, React, TypeScript, Tailwind CSS, Framer Motion, Resend, Stripe, Cloudflare Workers.
