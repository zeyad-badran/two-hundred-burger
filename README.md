# Two Hundred Burger

Website and online ordering for Two Hundred Burger, a smash burger restaurant in Amman, Jordan.
English at `/`, Arabic (right to left) at `/ar`.

> This is a proposal site. The menu, prices and delivery rates are samples until the
> restaurant confirms them, and card payment is a demo that takes no money.

## What is in it

- Public site: menu, cart, checkout with a map pin and delivery fee, WhatsApp ordering
- `/kitchen`: live orders and printable receipts for staff
- `/admin`: sales summary and menu editing for the owner

Built with Next.js 14, TypeScript, Tailwind CSS, Framer Motion, Leaflet and Supabase.

## Run it

Needs Node.js 18.18 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. Without the settings below, the public site runs with its built-in
menu, but orders, `/kitchen` and `/admin` do not work.

## Settings

Put these in `.env.local` on your computer and in the environment variables of your host.
Never commit them.

| Name | Needed for |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Database address |
| `SUPABASE_SECRET_KEY` | Database access from the server. Secret |
| `STAFF_DASHBOARD_PASSWORD`, `STAFF_SESSION_SECRET` | `/kitchen` sign-in. Secret |
| `OWNER_ADMIN_PASSWORD`, `OWNER_SESSION_SECRET` | `/admin` sign-in. Secret |
| `NEXT_PUBLIC_APP_URL` | Public address of the site, used for links and search engines |
| `RESTAURANT_WHATSAPP_NUMBER` | Number that receives order messages. Optional |
| `PAYMENT_MODE` | Only `mock` (the default) exists so far |
| `NOTIFICATION_MODE` | Defaults to `manual` |
| `KITCHEN_POLL_INTERVAL_MS` | How often the kitchen screen refreshes. Defaults to 10000 |
| `NEXT_PUBLIC_SITE_MODE` | Set to `demo` to show the demo bar at the top of the site. Optional |

## Database

The SQL files in `supabase/` run in the Supabase SQL editor: `schema.sql` first, then the
`phase-*` files in number order. `clear-orders.sql` deletes every order, so use it only to
remove test data before launch.

## Deploy

Import the repository in Vercel or Netlify, add the settings above, and deploy. Both detect
Next.js by themselves.

## Edit the content

| What | Where |
|---|---|
| Texts, WhatsApp number, social links, built-in menu | `lib/site-config.ts` (English and Arabic) |
| Branches: address, phone, hours, delivery rates | `lib/branches.ts` |
| Live menu and prices, once the database is connected | `/admin/menu` |
| Pictures | `public/images/`, sources in `public/images/CREDITS.md` |

How delivery fees are worked out: [DELIVERY_RADIUS_AND_FEES.md](DELIVERY_RADIUS_AND_FEES.md).

The food photos are free stock photos. Replace them with the restaurant's own, keeping the file
names, before launch.
