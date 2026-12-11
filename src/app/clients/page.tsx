"use client";

import { useCrm } from "@/lib/store";
import { PLAN_PRICING } from "@/lib/seed";
import { fmtPkr } from "@/lib/format";

const PLAN_BADGE: Record<string, string> = {
  Starter: "bg-sky-100 text-sky-800",
  Growth: "bg-violet-100 text-violet-800",
  Pro: "bg-amber-100 text-amber-800",
};

export default function ClientsPage() {
  const { clients } = useCrm();
  const monthlyTotal = clients.filter((c) => c.status === "Active").reduce((sum, c) => sum + c.monthlyPkr, 0);

  return (
    <div>
      <p className="text-sm font-bold uppercase tracking-widest text-brand-600">Sell the same CRM to many agencies</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">Clients</h1>
      <p className="mt-2 max-w-2xl text-slate-600">
        One system, many agencies. Each client agency gets its own login, its own listings and its own WhatsApp
        and Facebook inbox. You charge a one-time setup fee plus a monthly fee.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-[20px] bg-white p-5 shadow-card">
          <p className="text-sm font-semibold text-slate-500">Client agencies</p>
          <p className="mt-1 text-3xl font-black text-slate-900">{clients.length}</p>
        </div>
        <div className="rounded-[20px] bg-white p-5 shadow-card">
          <p className="text-sm font-semibold text-slate-500">Active paying clients</p>
          <p className="mt-1 text-3xl font-black text-slate-900">{clients.filter((c) => c.status === "Active").length}</p>
        </div>
        <div className="rounded-[20px] bg-white p-5 shadow-card">
          <p className="text-sm font-semibold text-slate-500">Monthly income (demo)</p>
          <p className="mt-1 text-3xl font-black text-slate-900">{fmtPkr(monthlyTotal)}<span className="text-base font-bold text-slate-500"> / month</span></p>
        </div>
      </div>

      {/* Mobile: cards */}
      <div className="mt-6 space-y-4 md:hidden">
        {clients.map((c) => (
          <div key={c.id} className="rounded-[20px] border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-bold text-slate-900">{c.agency}</h3>
                <p className="text-sm text-slate-500">{c.owner} · {c.city}</p>
              </div>
              <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ${PLAN_BADGE[c.plan]}`}>{c.plan}</span>
            </div>
            <p className="mt-3 text-sm text-slate-700">Setup {fmtPkr(c.setupFeePkr)} · Monthly {fmtPkr(c.monthlyPkr)}</p>
            <p className="mt-1 text-sm font-semibold text-slate-600">Status: {c.status}</p>
          </div>
        ))}
      </div>

      {/* Desktop: table */}
      <div className="mt-6 hidden overflow-x-auto rounded-[20px] border border-slate-200 bg-white shadow-sm md:block">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b-2 border-brand-900/20 bg-brand-900 text-white">
              <th className="px-4 py-3 font-bold">Agency</th>
              <th className="px-4 py-3 font-bold">Owner</th>
              <th className="px-4 py-3 font-bold">City</th>
              <th className="px-4 py-3 font-bold">Plan</th>
              <th className="px-4 py-3 font-bold">Setup fee</th>
              <th className="px-4 py-3 font-bold">Monthly</th>
              <th className="px-4 py-3 font-bold">Status</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((c) => (
              <tr key={c.id} className="border-b border-slate-200 hover:bg-brand-50/60">
                <td className="px-4 py-4 font-bold text-slate-900">{c.agency}</td>
                <td className="px-4 py-4 text-slate-700">{c.owner}</td>
                <td className="px-4 py-4 text-slate-700">{c.city}</td>
                <td className="px-4 py-4">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${PLAN_BADGE[c.plan]}`}>{c.plan}</span>
                </td>
                <td className="whitespace-nowrap px-4 py-4 font-bold text-slate-900">{fmtPkr(c.setupFeePkr)}</td>
                <td className="whitespace-nowrap px-4 py-4 font-bold text-slate-900">{fmtPkr(c.monthlyPkr)}</td>
                <td className="px-4 py-4 text-slate-700">{c.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mt-10 text-xl font-extrabold text-slate-900">Suggested pricing for new clients</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {PLAN_PRICING.map((p) => (
          <div key={p.plan} className="rounded-[20px] bg-white p-6 shadow-card">
            <p className="text-lg font-black text-slate-900">{p.plan}</p>
            <p className="mt-2 text-2xl font-black text-brand-700">{fmtPkr(p.setupFeePkr)} <span className="text-sm font-semibold text-slate-500">setup</span></p>
            <p className="text-lg font-bold text-slate-900">{fmtPkr(p.monthlyPkr)} <span className="text-sm font-semibold text-slate-500">/ month</span></p>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {p.features.map((f) => (
                <li key={f} className="flex gap-2">
                  <span className="font-black text-green-600">✓</span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
