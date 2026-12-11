"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useCrm } from "@/lib/store";
import { fmtPkr } from "@/lib/format";
import type { Listing, ListingType } from "@/lib/types";

const TYPE_FILTERS: Array<"All" | ListingType> = ["All", "Plot", "House", "File"];

export default function ListingsPage() {
  const { listings, addListing, updateListing, deleteListing } = useCrm();
  const [search, setSearch] = useState("");
  const [type, setType] = useState<"All" | ListingType>("All");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Listing | null>(null);

  const filtered = useMemo(
    () =>
      listings.filter((l) => {
        if (type !== "All" && l.type !== type) return false;
        if (search && !`${l.title} ${l.sector} ${l.size}`.toLowerCase().includes(search.toLowerCase())) return false;
        return true;
      }),
    [listings, search, type],
  );

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-brand-600">Properties</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">Listings</h1>
          <p className="mt-2 text-slate-600">
            {listings.length} properties in the database · {listings.filter((l) => l.status === "For Sale").length} for sale.
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/upload" className="rounded-full bg-white px-4 py-2.5 text-sm font-bold text-brand-700 ring-1 ring-slate-300 hover:bg-slate-50">
            Upload Excel →
          </Link>
          <button
            onClick={() => { setEditing(null); setShowForm((v) => !v); }}
            className="rounded-full bg-brand-900 px-4 py-2.5 text-sm font-bold text-white hover:bg-brand-800"
          >
            + Add Listing
          </button>
        </div>
      </div>

      {(showForm || editing) && (
        <ListingForm
          initial={editing ?? undefined}
          onCancel={() => { setShowForm(false); setEditing(null); }}
          onSave={(data) => {
            if (editing) updateListing(editing.id, data);
            else addListing({ ...data, status: "For Sale" });
            setShowForm(false);
            setEditing(null);
          }}
        />
      )}

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search title, sector or size…"
          className="min-w-56 flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
        />
        <div className="flex gap-2">
          {TYPE_FILTERS.map((t) => (
            <button
              key={t}
              onClick={() => setType(t)}
              className={`rounded-full px-4 py-2 text-sm font-bold ${
                type === t ? "bg-brand-900 text-white" : "bg-white text-slate-600 ring-1 ring-slate-200"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile: cards */}
      <div className="mt-6 space-y-4 md:hidden">
        {filtered.map((l) => (
          <div key={l.id} className="rounded-[20px] border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-base font-bold leading-snug text-slate-900">{l.title}</h3>
              <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ${l.status === "For Sale" ? "bg-green-100 text-green-800" : "bg-slate-200 text-slate-600"}`}>
                {l.status}
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-600">{l.type} · {l.sector} · {l.size}</p>
            <p className="mt-2 text-base font-black text-slate-900">{fmtPkr(l.pricePkr)}</p>
            <div className="mt-3 flex gap-2">
              <button onClick={() => { setEditing(l); setShowForm(false); }} className="rounded-full bg-brand-50 px-4 py-2 text-sm font-bold text-brand-700 ring-1 ring-brand-200">
                Edit
              </button>
              <button onClick={() => { if (window.confirm(`Delete "${l.title}"?`)) deleteListing(l.id); }} className="rounded-full bg-red-50 px-4 py-2 text-sm font-bold text-red-700 ring-1 ring-red-200">
                Delete
              </button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && <p className="rounded-xl bg-white p-6 text-center text-slate-500">No listings match your search.</p>}
      </div>

      {/* Desktop: table */}
      <div className="mt-6 hidden overflow-x-auto rounded-[20px] border border-slate-200 bg-white shadow-sm md:block">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b-2 border-brand-900/20 bg-brand-900 text-white">
              <th className="px-4 py-3 font-bold">Title</th>
              <th className="px-4 py-3 font-bold">Type</th>
              <th className="px-4 py-3 font-bold">Sector</th>
              <th className="px-4 py-3 font-bold">Size</th>
              <th className="px-4 py-3 font-bold">Price (PKR)</th>
              <th className="px-4 py-3 font-bold">Status</th>
              <th className="px-4 py-3 font-bold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((l) => (
              <tr key={l.id} className="border-b border-slate-200 align-top transition hover:bg-brand-50/60">
                <td className="px-4 py-4 font-bold text-slate-900">{l.title}</td>
                <td className="whitespace-nowrap px-4 py-4 text-slate-700">{l.type}</td>
                <td className="whitespace-nowrap px-4 py-4 text-slate-700">{l.sector}</td>
                <td className="whitespace-nowrap px-4 py-4 text-slate-700">{l.size}</td>
                <td className="whitespace-nowrap px-4 py-4 font-bold text-slate-900">{fmtPkr(l.pricePkr)}</td>
                <td className="whitespace-nowrap px-4 py-4">
                  <button
                    onClick={() => updateListing(l.id, { status: l.status === "For Sale" ? "Sold" : "For Sale" })}
                    className={`rounded-full px-2.5 py-1 text-xs font-bold ${l.status === "For Sale" ? "bg-green-100 text-green-800" : "bg-slate-200 text-slate-600"}`}
                    title="Click to toggle status"
                  >
                    {l.status}
                  </button>
                </td>
                <td className="whitespace-nowrap px-4 py-4">
                  <button onClick={() => { setEditing(l); setShowForm(false); }} className="mr-3 font-bold text-brand-600 hover:underline">Edit</button>
                  <button onClick={() => { if (window.confirm(`Delete "${l.title}"?`)) deleteListing(l.id); }} className="font-bold text-red-600 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <p className="p-6 text-center text-slate-500">No listings match your search.</p>}
      </div>
    </div>
  );
}

function ListingForm({
  initial,
  onCancel,
  onSave,
}: {
  initial?: Listing;
  onCancel: () => void;
  onSave: (data: Omit<Listing, "id" | "status">) => void;
}) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [type, setType] = useState<ListingType>(initial?.type ?? "Plot");
  const [sector, setSector] = useState(initial?.sector ?? "");
  const [size, setSize] = useState(initial?.size ?? "");
  const [price, setPrice] = useState(initial ? String(initial.pricePkr) : "");
  const [error, setError] = useState("");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const pricePkr = Number(price.replace(/,/g, ""));
        if (!title.trim() || !sector.trim() || !size.trim() || !Number.isFinite(pricePkr) || pricePkr <= 0) {
          setError("Please fill in the title, sector, size and a valid price.");
          return;
        }
        onSave({ title: title.trim(), type, sector: sector.trim(), size: size.trim(), pricePkr });
      }}
      className="mt-6 rounded-[20px] border border-brand-200 bg-white p-6 shadow-card"
    >
      <h2 className="text-lg font-bold text-slate-900">{initial ? "Edit listing" : "Add a listing"}</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-slate-700">
          Title
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. 5 Marla Plot — Sector A" className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-normal" />
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          Type
          <select value={type} onChange={(e) => setType(e.target.value as ListingType)} className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-normal">
            <option>Plot</option>
            <option>House</option>
            <option>File</option>
          </select>
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          Sector / Area
          <input value={sector} onChange={(e) => setSector(e.target.value)} placeholder="e.g. Sector A" className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-normal" />
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          Size
          <input value={size} onChange={(e) => setSize(e.target.value)} placeholder="e.g. 5 Marla" className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-normal" />
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          Price (PKR)
          <input value={price} onChange={(e) => setPrice(e.target.value)} placeholder="e.g. 5000000" inputMode="numeric" className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-normal" />
        </label>
      </div>
      {error && <p className="mt-3 text-sm font-semibold text-red-600">{error}</p>}
      <div className="mt-5 flex gap-2">
        <button type="submit" className="rounded-full bg-brand-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-800">
          {initial ? "Save changes" : "Add listing"}
        </button>
        <button type="button" onClick={onCancel} className="rounded-full bg-white px-5 py-2.5 text-sm font-bold text-slate-600 ring-1 ring-slate-300">
          Cancel
        </button>
      </div>
    </form>
  );
}
