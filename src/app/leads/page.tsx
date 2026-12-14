"use client";

import { useEffect, useMemo, useState } from "react";
import { useCrm } from "@/lib/store";
import { fmtPkr } from "@/lib/format";
import { LEAD_STAGES, STAGE_COLORS, type Lead, type LeadStage } from "@/lib/types";

const SOURCE_BADGE: Record<string, string> = {
  WhatsApp: "bg-green-100 text-green-800",
  Facebook: "bg-blue-100 text-blue-800",
  Website: "bg-slate-200 text-slate-700",
};

export default function LeadsPage() {
  const { leads: demoLeads, updateLeadStage } = useCrm();
  const [liveLeads, setLiveLeads] = useState<Lead[] | null>(null);
  const [stageFilter, setStageFilter] = useState<LeadStage | "All">("All");
  const [selected, setSelected] = useState<Lead | null>(null);

  // If a database is configured, show real leads from the WhatsApp agent;
  // otherwise keep the localStorage demo behaviour exactly as before.
  useEffect(() => {
    let cancelled = false;
    fetch("/api/leads")
      .then((r) => r.json())
      .then((data: { configured?: boolean; leads?: Lead[] }) => {
        if (!cancelled && data.configured && Array.isArray(data.leads)) {
          setLiveLeads(data.leads);
        }
      })
      .catch(() => {
        // Offline or API unavailable — demo mode continues.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const leads = liveLeads ?? demoLeads;

  const handleStageChange = (id: string, stage: LeadStage) => {
    if (liveLeads) {
      setLiveLeads((prev) => (prev ? prev.map((l) => (l.id === id ? { ...l, stage } : l)) : prev));
    } else {
      updateLeadStage(id, stage);
    }
  };

  const filtered = useMemo(
    () => (stageFilter === "All" ? leads : leads.filter((l) => l.stage === stageFilter)),
    [leads, stageFilter],
  );

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: leads.length };
    for (const s of LEAD_STAGES) c[s] = leads.filter((l) => l.stage === s).length;
    return c;
  }, [leads]);

  const shown = selected ? leads.find((l) => l.id === selected.id) ?? selected : null;

  return (
    <div>
      <p className="text-sm font-bold uppercase tracking-widest text-brand-600">Sales pipeline</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">Leads</h1>
      <p className="mt-2 text-slate-600">
        Every buyer enquiry, from WhatsApp, Facebook or the website — move them from New to Won.
      </p>
      {liveLeads && (
        <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-800">
          <span className="h-2 w-2 rounded-full bg-green-600" />
          Live leads from WhatsApp
        </p>
      )}

      <div className="mt-6 flex flex-wrap gap-2">
        {(["All", ...LEAD_STAGES] as const).map((s) => (
          <button
            key={s}
            onClick={() => setStageFilter(s)}
            className={`rounded-full px-4 py-2 text-sm font-bold ${
              stageFilter === s ? "bg-brand-900 text-white" : "bg-white text-slate-600 ring-1 ring-slate-200"
            }`}
          >
            {s} · {counts[s] ?? 0}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          {/* Mobile: cards */}
          <div className="space-y-4 md:hidden">
            {filtered.map((l) => (
              <button key={l.id} onClick={() => setSelected(l)} className="w-full rounded-[20px] border border-slate-200 bg-white p-5 text-left shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-bold text-slate-900">{l.name}</p>
                    <p className="text-sm text-slate-500">{l.interest}</p>
                  </div>
                  <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ${STAGE_COLORS[l.stage]}`}>{l.stage}</span>
                </div>
                <p className="mt-2 text-sm font-bold text-slate-900">{fmtPkr(l.budgetPkr)}</p>
                <p className="text-xs text-slate-500">{l.phone} · {l.source} · {l.date}</p>
              </button>
            ))}
            {filtered.length === 0 && <p className="rounded-xl bg-white p-6 text-center text-slate-500">No leads in this stage.</p>}
          </div>

          {/* Desktop: table */}
          <div className="hidden overflow-x-auto rounded-[20px] border border-slate-200 bg-white shadow-sm md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b-2 border-brand-900/20 bg-brand-900 text-white">
                  <th className="px-4 py-3 font-bold">Name</th>
                  <th className="px-4 py-3 font-bold">Interest</th>
                  <th className="px-4 py-3 font-bold">Budget</th>
                  <th className="px-4 py-3 font-bold">Source</th>
                  <th className="px-4 py-3 font-bold">Stage</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((l) => (
                  <tr
                    key={l.id}
                    onClick={() => setSelected(l)}
                    className={`cursor-pointer border-b border-slate-200 transition hover:bg-brand-50/60 ${shown?.id === l.id ? "bg-brand-50" : ""}`}
                  >
                    <td className="px-4 py-4">
                      <p className="font-bold text-slate-900">{l.name}</p>
                      <p className="text-xs text-slate-500">{l.phone}</p>
                    </td>
                    <td className="px-4 py-4 text-slate-700">{l.interest}</td>
                    <td className="whitespace-nowrap px-4 py-4 font-bold text-slate-900">{fmtPkr(l.budgetPkr)}</td>
                    <td className="whitespace-nowrap px-4 py-4">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${SOURCE_BADGE[l.source]}`}>{l.source}</span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-4">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${STAGE_COLORS[l.stage]}`}>{l.stage}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && <p className="p-6 text-center text-slate-500">No leads in this stage.</p>}
          </div>
        </div>

        <div className="lg:col-span-2">
          {shown ? (
            <div className="rounded-[20px] bg-white p-6 shadow-card lg:sticky lg:top-6">
              <h2 className="text-lg font-bold text-slate-900">{shown.name}</h2>
              <p className="text-sm text-slate-500">{shown.phone} · {shown.source} · {shown.date}</p>
              <dl className="mt-4 space-y-3 text-sm">
                <div>
                  <dt className="font-semibold text-slate-500">Interested in</dt>
                  <dd className="font-bold text-slate-900">{shown.interest}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-slate-500">Budget</dt>
                  <dd className="font-bold text-slate-900">{fmtPkr(shown.budgetPkr)}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-slate-500">Notes</dt>
                  <dd className="whitespace-pre-line text-slate-700">{shown.notes}</dd>
                </div>
              </dl>
              <label className="mt-5 block text-sm font-semibold text-slate-700">
                Stage
                <select
                  value={shown.stage}
                  onChange={(e) => handleStageChange(shown.id, e.target.value as LeadStage)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-normal"
                >
                  {LEAD_STAGES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </label>
              <p className="mt-4 text-xs text-slate-500">
                In the live version, changing the stage here also updates the follow-up reminders.
              </p>
            </div>
          ) : (
            <div className="rounded-[20px] bg-white p-6 text-center text-slate-500 shadow-card">
              Click a lead to see the details here.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
