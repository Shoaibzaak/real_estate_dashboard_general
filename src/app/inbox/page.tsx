"use client";

import { useEffect, useMemo, useState } from "react";
import { useCrm } from "@/lib/store";
import { fmtPkr } from "@/lib/format";

type Channel = "WhatsApp" | "Facebook";

export default function InboxPage() {
  const { threads, leads, addMessage, markThreadRead, simulateWhatsApp } = useCrm();
  const [channel, setChannel] = useState<Channel>("WhatsApp");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [draft, setDraft] = useState("");

  const channelThreads = useMemo(() => threads.filter((t) => t.channel === channel), [threads, channel]);
  const active = threads.find((t) => t.id === activeId) ?? channelThreads[0] ?? null;
  const lead = active ? leads.find((l) => l.id === active.leadId) : null;

  useEffect(() => {
    if (active) markThreadRead(active.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active?.id]);

  const sendReply = () => {
    if (!active || !draft.trim()) return;
    addMessage(active.id, draft.trim());
    setDraft("");
  };

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-brand-600">All chats in one place</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">Inbox</h1>
          <p className="mt-2 text-slate-600">WhatsApp and Facebook queries arrive here as leads. Reply without leaving the dashboard.</p>
        </div>
        <button
          onClick={() => {
            const id = simulateWhatsApp();
            setChannel("WhatsApp");
            setActiveId(id);
          }}
          className="rounded-full bg-green-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-green-700"
        >
          Simulate incoming WhatsApp query
        </button>
      </div>

      <div className="mt-6 flex gap-2">
        {(["WhatsApp", "Facebook"] as const).map((c) => {
          const unread = threads.filter((t) => t.channel === c && t.unread).length;
          return (
            <button
              key={c}
              onClick={() => { setChannel(c); setActiveId(null); }}
              className={`rounded-full px-5 py-2.5 text-sm font-bold ${
                channel === c
                  ? c === "WhatsApp" ? "bg-green-600 text-white" : "bg-facebook-500 text-white"
                  : "bg-white text-slate-600 ring-1 ring-slate-200"
              }`}
            >
              {c} {unread > 0 && `(${unread} new)`}
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* Chat list */}
        <div className="rounded-[20px] bg-white shadow-card lg:col-span-1">
          <p className="border-b border-slate-100 px-5 py-4 text-sm font-bold text-slate-700">
            {channel} chats · {channelThreads.length}
          </p>
          <ul className="divide-y divide-slate-100">
            {channelThreads.map((t) => {
              const last = t.messages[t.messages.length - 1];
              return (
                <li key={t.id}>
                  <button
                    onClick={() => setActiveId(t.id)}
                    className={`flex w-full items-start justify-between gap-3 px-5 py-4 text-left transition hover:bg-slate-50 ${active?.id === t.id ? "bg-brand-50" : ""}`}
                  >
                    <span className="min-w-0">
                      <span className="flex items-center gap-2 font-bold text-slate-900">
                        {t.name}
                        {t.unread && <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-green-500" />}
                      </span>
                      <span className="mt-0.5 block truncate text-sm text-slate-500">{last?.text ?? ""}</span>
                    </span>
                    <span className="shrink-0 text-xs text-slate-400">{t.lastTime}</span>
                  </button>
                </li>
              );
            })}
            {channelThreads.length === 0 && <li className="px-5 py-6 text-center text-sm text-slate-500">No chats on this channel yet.</li>}
          </ul>
        </div>

        {/* Thread */}
        <div className="lg:col-span-2">
          {active ? (
            <div className="flex flex-col rounded-[20px] bg-white shadow-card">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                <div>
                  <p className="font-bold text-slate-900">{active.name}</p>
                  <p className="text-xs text-slate-500">
                    {active.channel} · {active.phone}
                  </p>
                </div>
                <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${active.channel === "WhatsApp" ? "bg-green-100 text-green-800" : "bg-blue-100 text-blue-800"}`}>
                  {active.channel}
                </span>
              </div>

              <div className="flex-1 space-y-3 px-5 py-5">
                {active.messages.map((m) => (
                  <div key={m.id} className={`flex ${m.from === "agent" ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                        m.from === "agent" ? "rounded-br-sm bg-brand-900 text-white" : "rounded-bl-sm bg-slate-100 text-slate-800"
                      }`}
                    >
                      <p>{m.text}</p>
                      <p className={`mt-1 text-right text-[11px] ${m.from === "agent" ? "text-slate-300" : "text-slate-400"}`}>{m.time}</p>
                    </div>
                  </div>
                ))}
              </div>

              {lead && (
                <div className="mx-5 mb-4 rounded-xl bg-slate-50 p-4 text-sm ring-1 ring-slate-200">
                  <p className="font-bold text-slate-900">Lead details</p>
                  <p className="mt-1 text-slate-600">
                    Interested in {lead.interest} · Budget {fmtPkr(lead.budgetPkr)} · Stage: {lead.stage}
                  </p>
                </div>
              )}

              <div className="flex gap-2 border-t border-slate-100 p-4">
                <input
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter") sendReply(); }}
                  placeholder={`Reply on ${active.channel}… (demo — stays on this screen)`}
                  className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
                />
                <button onClick={sendReply} className="shrink-0 rounded-full bg-brand-900 px-5 py-3 text-sm font-bold text-white hover:bg-brand-800">
                  Send
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-[20px] bg-white p-8 text-center text-slate-500 shadow-card">
              Select a chat to read it here.
            </div>
          )}
        </div>
      </div>

      <p className="mt-6 rounded-xl bg-slate-50 p-4 text-sm text-slate-500 ring-1 ring-slate-200">
        Demo note: these chats are invented. In the live version, real WhatsApp and Facebook messages arrive here
        through the WhatsApp Cloud API and the Facebook Messenger API — see the Go Live page.
      </p>
    </div>
  );
}
