import Link from "next/link";

const STEPS = [
  {
    title: "1. WhatsApp — Meta WhatsApp Cloud API",
    body: "Create a free Meta developer account and a WhatsApp Business app. Meta gives you a free test phone number to try it with. When you are ready for a real client, add the client's own WhatsApp Business number — it must be a number that is not already running WhatsApp on a phone. Then point the webhook at this dashboard (for example /api/whatsapp/webhook) so every incoming message lands in the Inbox and creates a lead automatically. Replies sent from the dashboard go back through the same API.",
    cost: "Setup is free. Meta charges a small fee per conversation (a 24-hour chat window) — a few rupees per chat in Pakistan. The exact rate is on Meta's WhatsApp pricing page and it changes from time to time.",
  },
  {
    title: "2. Facebook — Messenger API",
    body: "Create a Facebook Page for the agency (or use the one it already has) and a Meta developer app with the Messenger permission. Connect the Page, point the webhook at this dashboard (for example /api/facebook/webhook), and every message sent to the Page appears in the Inbox next to the WhatsApp chats. Replies go back through Messenger the same way.",
    cost: "Messenger itself has no per-message fee from Meta. Setup is free; the only work is the app review step, where Meta checks that the app only reads the Page's own messages.",
  },
  {
    title: "3. Database — MongoDB Atlas (free tier)",
    body: "This demo keeps data in the browser (localStorage) so anyone can try it with no setup. For the real product, create a free MongoDB Atlas cluster (M0, 512 MB — free forever) and put its connection string in an environment variable on Vercel called MONGODB_URI. The data layer is already structured for this: listings, leads, threads and clients are plain records in src/lib/types.ts, so the store in src/lib/store.tsx can be swapped for database calls without changing the pages.",
    cost: "Free tier is free. It holds thousands of listings and leads. You only pay when a client grows past the free tier.",
  },
  {
    title: "4. Hosting — Vercel",
    body: "Deploy this project to Vercel (npx vercel deploy --prod). The free Hobby plan is enough for a demo and for small agencies. Add the domain later when the agency buys its own.",
    cost: "Free to start. A custom domain costs about $10 a year.",
  },
];

export default function GoLivePage() {
  return (
    <div>
      <p className="text-sm font-bold uppercase tracking-widest text-brand-600">From demo to real</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">Go Live</h1>
      <p className="mt-2 max-w-2xl text-slate-600">
        This dashboard is a demo — dummy data only, nothing connected. These are the four steps to connect the
        real WhatsApp, Facebook and database when a client buys it.
      </p>

      <div className="mt-8 space-y-6">
        {STEPS.map((s) => (
          <div key={s.title} className="rounded-[20px] bg-white p-6 shadow-card">
            <h2 className="text-lg font-bold text-slate-900">{s.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.body}</p>
            <p className="mt-3 rounded-xl bg-slate-50 p-3 text-sm text-slate-700 ring-1 ring-slate-200">
              <strong>Cost:</strong> {s.cost}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-[20px] border border-amber-200 bg-amber-50 p-6">
        <p className="font-bold text-amber-900">The honest summary</p>
        <p className="mt-1 text-sm leading-relaxed text-amber-800">
          Building this costs nothing — Next.js, MongoDB free tier, Vercel free tier and Meta&apos;s APIs are all
          free to set up. Running it costs a little: the WhatsApp per-conversation fee and a domain. That is why
          this can be sold to a Gujranwala agent for far less than GoHighLevel ($97–$297 a month) and still make
          good money.
        </p>
        <Link href="/" className="mt-3 inline-block font-bold text-brand-700 hover:underline">
          ← Back to the dashboard
        </Link>
      </div>
    </div>
  );
}
