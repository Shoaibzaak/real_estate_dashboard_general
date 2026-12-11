# EstateCRM — Real Estate CRM Dashboard (Demo)

An all-in-one CRM dashboard for real estate agencies, built to demo to clients and
sell to them — in the style of GoHighLevel, but WhatsApp-first and made for
Pakistani agents.

**This is a demo.** All data is dummy (sample agency "Demo Realty", DHA Gujranwala).
Nothing is connected to any website, WhatsApp or Facebook.

## What it does

- **Dashboard** — stat cards (listings, leads, WhatsApp/Facebook chats), a leads-per-day
  bar chart, and recent leads.
- **Listings** — table of plots, houses and files with search, type filter, add / edit /
  delete. Click a listing's status to toggle For Sale / Sold.
- **Upload Excel** — drag-and-drop or pick a `.xlsx` / `.csv` file. It is parsed in the
  browser (SheetJS), shown as a preview table, then imported into Listings. Includes a
  "Download sample Excel template" button and a "Export listings to CSV" button.
- **Leads & Pipeline** — leads with stages New → Contacted → Viewing Booked → Won / Lost.
  Click a lead to see details and change its stage.
- **Inbox** — WhatsApp and Facebook tabs. Chat list + conversation thread + reply box.
  A "Simulate incoming WhatsApp query" button creates a new lead and a new chat thread,
  the way a real incoming message would.
- **Clients** — the multi-agency selling model: sample client agencies, plans and
  suggested PKR pricing (setup fee + monthly).
- **Go Live** — plain-words guide to connecting the real WhatsApp Cloud API, Facebook
  Messenger API, MongoDB Atlas and Vercel, and what each costs.

## How data works in the demo

State lives in React state (`src/lib/store.tsx`) and is saved to the browser's
`localStorage`, so listings you add and files you import survive a reload. A "Reset demo
data" is not in the UI — clear the browser's site data to restore the seed data in
`src/lib/seed.ts`.

The data layer is structured so a real database can be wired later without changing
the pages: listings, leads, threads and clients are plain records in
`src/lib/types.ts`. For production, create a free MongoDB Atlas cluster (M0, 512 MB)
and put its connection string in a `MONGODB_URI` environment variable on Vercel, then
swap the store's localStorage read/writes for database calls.

## Run it

```bash
npm install
npm run dev      # open http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
```

## Deploy it (Vercel)

```bash
npx vercel deploy --prod
```

No Node server, no runtime filesystem writes, no secrets needed for the demo.

## Going live (summary)

Full steps are on the Go Live page inside the app:

1. **WhatsApp** — Meta WhatsApp Cloud API (free setup; Meta charges a small
   per-conversation fee, a few rupees per chat in Pakistan).
2. **Facebook** — Messenger API via the agency's Facebook Page (no per-message fee;
   needs Meta app review).
3. **Database** — MongoDB Atlas free tier, connection string in `MONGODB_URI`.
4. **Hosting** — Vercel free Hobby plan; add a domain later (~$10/year).
