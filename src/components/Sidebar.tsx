"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCrm } from "@/lib/store";

const NAV = [
  { href: "/", label: "Dashboard" },
  { href: "/listings", label: "Listings" },
  { href: "/upload", label: "Upload Excel" },
  { href: "/leads", label: "Leads & Pipeline" },
  { href: "/inbox", label: "Inbox" },
  { href: "/clients", label: "Clients" },
  { href: "/go-live", label: "Go Live" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { threads } = useCrm();
  const [open, setOpen] = useState(false);
  const unread = threads.filter((t) => t.unread).length;

  const linkClass = (href: string) =>
    `flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition ${
      pathname === href ? "bg-white/15 text-white" : "text-slate-300 hover:bg-white/10 hover:text-white"
    }`;

  return (
    <>
      {/* Mobile top bar */}
      <header className="sticky top-0 z-40 flex items-center justify-between bg-brand-900 px-4 py-3 text-white lg:hidden">
        <Link href="/" className="text-base font-black tracking-tight">
          EstateCRM
        </Link>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-amber-400 px-2.5 py-1 text-[11px] font-black uppercase tracking-wider text-brand-950">
            Demo
          </span>
          <button
            onClick={() => setOpen((v) => !v)}
            className="rounded-lg border border-white/30 px-3 py-1.5 text-sm font-bold"
            aria-label="Toggle menu"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      {open && (
        <nav className="border-b border-brand-950/10 bg-brand-900 px-3 pb-4 pt-1 lg:hidden">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className={linkClass(item.href)}>
              <span>{item.label}</span>
              {item.href === "/inbox" && unread > 0 && (
                <span className="rounded-full bg-green-500 px-2 py-0.5 text-xs font-black text-white">{unread}</span>
              )}
            </Link>
          ))}
          <p className="px-4 pt-3 text-xs text-slate-400">Demo Realty · DHA Gujranwala</p>
        </nav>
      )}

      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col bg-brand-900 text-white lg:flex">
        <div className="px-5 pb-4 pt-6">
          <p className="text-xl font-black tracking-tight">EstateCRM</p>
          <p className="mt-1 text-xs text-slate-400">All-in-one CRM for real estate</p>
          <span className="mt-3 inline-block rounded-full bg-amber-400 px-2.5 py-1 text-[11px] font-black uppercase tracking-wider text-brand-950">
            Demo · dummy data
          </span>
        </div>
        <nav className="flex-1 space-y-1 px-3">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className={linkClass(item.href)}>
              <span>{item.label}</span>
              {item.href === "/inbox" && unread > 0 && (
                <span className="rounded-full bg-green-500 px-2 py-0.5 text-xs font-black text-white">{unread}</span>
              )}
            </Link>
          ))}
        </nav>
        <div className="border-t border-white/10 px-5 py-4">
          <p className="text-sm font-bold">Demo Realty</p>
          <p className="text-xs text-slate-400">DHA Gujranwala · Pakistan</p>
          <p className="mt-2 text-[11px] leading-snug text-slate-500">
            Demo version — not connected to any website, WhatsApp or Facebook.
          </p>
        </div>
      </aside>
    </>
  );
}
