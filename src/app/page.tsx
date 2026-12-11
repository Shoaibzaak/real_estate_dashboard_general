"use client";

import Link from "next/link";
import { useCrm } from "@/lib/store";
import { SEED_LEADS_PER_DAY } from "@/lib/seed";
import { fmtPkr } from "@/lib/format";
import { STAGE_COLORS } from "@/lib/types";

export default function DashboardPage() {
  const { listings, leads, threads } = useCrm();

  const forSale = listings.filter((l) => l.status === "For Sale").length;
  const newLeads = leads.filter((l) => l.stage === "New").length;
  const waChats = threads.filter((t) => t.channel === "WhatsApp").length;
  const fbChats = threads.filter((t) => t.channel === "Facebook").length;
  const maxDay = Math.max(...SEED_LEADS_PER_DAY.map((d) => d.leads), 1);
  const recent = leads.slice(0, 5);

  const stats = [
    { label: "Total Listings", value: String(listings.length), sub: `${forSale} for sale`, href: "/listings" },
    { label: "New Leads", value: String(newLeads), sub: `${leads.length} leads in total`, href: "/leads" },
    { label: "WhatsApp Chats", value: String(waChats), sub: "in the inbox", href: "/inbox" },
    { label: "Facebook Chats", value: String(fbChats), sub: "in the inbox", href: "/inbox" },
  ];

  return (
    <div>
      <p className="text-sm font-bold uppercase tracking-widest text-brand-600">Demo Realty · DHA Gujranwala</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">Dashboard</h1>
      <p className="mt-2 text-slate-600">
        Everything in one place — your listings, your leads, and every WhatsApp and Facebook chat.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className="rounded-[20px] bg-white p-5 shadow-card transition hover:shadow-lg">
            <p className="text-sm font-semibold text-slate-500">{s.label}</p>
            <p className="mt-1 text-3xl font-black text-slate-900">{s.value}</p>
            <p className="mt-1 text-xs text-slate-500">{s.sub}</p>
          </Link>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="rounded-[20px] bg-white p-6 shadow-card">
          <h2 className="text-lg font-bold text-slate-900">New leads — last 7 days</h2>
          <p className="text-sm text-slate-500">How many new buyers asked about a property each day.</p>
          <div className="mt-6 flex h-40 items-end gap-3">
            {SEED_LEADS_PER_DAY.map((d) => (
              <div key={d.day} className="flex flex-1 flex-col items-center gap-2">
                <span className="text-xs font-bold text-slate-700">{d.leads}</span>
                <div
                  className="w-full max-w-10 rounded-t-lg bg-brand-600"
                  style={{ height: `${Math.max((d.leads / maxDay) * 110, 8)}px` }}
                />
                <span className="text-xs font-semibold text-slate-500">{d.day}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[20px] bg-white p-6 shadow-card">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">Recent leads</h2>
            <Link href="/leads" className="text-sm font-bold text-brand-600 hover:underline">
              View all →
            </Link>
          </div>
          <ul className="mt-4 divide-y divide-slate-100">
            {recent.map((l) => (
              <li key={l.id} className="flex items-center justify-between gap-3 py-3">
                <div>
                  <p className="font-bold text-slate-900">{l.name}</p>
                  <p className="text-sm text-slate-500">
                    {l.interest} · {fmtPkr(l.budgetPkr)}
                  </p>
                </div>
                <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ${STAGE_COLORS[l.stage]}`}>
                  {l.stage}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6 rounded-[20px] border border-amber-200 bg-amber-50 p-5">
        <p className="font-bold text-amber-900">This is a demo with dummy data.</p>
        <p className="mt-1 text-sm text-amber-800">
          Nothing here is connected to a real website, WhatsApp or Facebook. Try the{" "}
          <Link href="/inbox" className="font-bold underline">Inbox</Link> — press “Simulate incoming WhatsApp query”
          to see a new lead arrive — or <Link href="/upload" className="font-bold underline">upload an Excel file</Link> and
          watch it become listings.
        </p>
      </div>
    </div>
  );
}
