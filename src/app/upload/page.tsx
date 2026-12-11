"use client";

import { useCallback, useRef, useState } from "react";
import * as XLSX from "xlsx";
import { useCrm } from "@/lib/store";
import { fmtPkr, parsePkr } from "@/lib/format";
import type { ListingType } from "@/lib/types";

interface ParsedRow {
  title: string;
  type: ListingType;
  sector: string;
  size: string;
  pricePkr: number;
  rowNo: number;
}

const TEMPLATE_HEADERS = ["Title", "Type", "Sector", "Size", "Price (PKR)"];

const TEMPLATE_ROWS: Array<[string, string, string, string, number]> = [
  ["5 Marla Residential Plot — Sector A", "Plot", "Sector A", "5 Marla", 5000000],
  ["10 Marla Residential Plot — Sector B", "Plot", "Sector B", "10 Marla", 8000000],
  ["1 Kanal House — Sector G", "House", "Sector G", "1 Kanal", 28000000],
];

function normalizeType(v: string): ListingType {
  const s = v.trim().toLowerCase();
  if (s === "house") return "House";
  if (s === "file") return "File";
  return "Plot";
}

function parseWorkbook(wb: XLSX.WorkBook): { rows: ParsedRow[]; skipped: number } {
  const sheet = wb.Sheets[wb.SheetNames[0]];
  const json = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, { defval: "" });
  const rows: ParsedRow[] = [];
  let skipped = 0;
  json.forEach((r, i) => {
    const title = String(r["Title"] ?? r["title"] ?? "").trim();
    const sector = String(r["Sector"] ?? r["sector"] ?? r["Area"] ?? r["area"] ?? "").trim();
    const size = String(r["Size"] ?? r["size"] ?? "").trim();
    const rawPrice = r["Price (PKR)"] ?? r["Price"] ?? r["price"] ?? "";
    const pricePkr = typeof rawPrice === "number" ? rawPrice : parsePkr(String(rawPrice));
    if (!title || !sector || !size || !pricePkr || pricePkr <= 0) {
      skipped += 1;
      return;
    }
    rows.push({
      title,
      type: normalizeType(String(r["Type"] ?? r["type"] ?? "Plot")),
      sector,
      size,
      pricePkr,
      rowNo: i + 2,
    });
  });
  return { rows, skipped };
}

export default function UploadPage() {
  const { listings, importListings } = useCrm();
  const [parsed, setParsed] = useState<ParsedRow[]>([]);
  const [skipped, setSkipped] = useState(0);
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState("");
  const [imported, setImported] = useState(0);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(async (file: File) => {
    setError("");
    setImported(0);
    setFileName(file.name);
    try {
      const buf = await file.arrayBuffer();
      const wb = XLSX.read(buf, { type: "array" });
      const { rows, skipped: n } = parseWorkbook(wb);
      setParsed(rows);
      setSkipped(n);
      if (rows.length === 0) setError("No valid rows found. Check the columns: Title, Type, Sector, Size, Price (PKR).");
    } catch {
      setError("Could not read this file. Please upload a valid .xlsx or .csv file.");
      setParsed([]);
    }
  }, []);

  const downloadTemplate = useCallback(() => {
    const ws = XLSX.utils.aoa_to_sheet([TEMPLATE_HEADERS, ...TEMPLATE_ROWS]);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Listings");
    const out = XLSX.write(wb, { type: "array", bookType: "xlsx" });
    const blob = new Blob([out], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "estatecrm-listings-template.xlsx";
    a.click();
    URL.revokeObjectURL(url);
  }, []);

  const exportCsv = useCallback(() => {
    const esc = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
    const lines = [
      TEMPLATE_HEADERS.join(","),
      ...listings.map((l) => [l.title, l.type, l.sector, l.size, l.pricePkr].map(esc).join(",")),
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "estatecrm-listings.csv";
    a.click();
    URL.revokeObjectURL(url);
  }, [listings]);

  return (
    <div>
      <p className="text-sm font-bold uppercase tracking-widest text-brand-600">Bulk import</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">Upload Excel</h1>
      <p className="mt-2 max-w-2xl text-slate-600">
        Upload an Excel or CSV file of houses and plots and it becomes listings in the database.
        Columns needed: <strong>Title, Type, Sector, Size, Price (PKR)</strong>.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        <button onClick={downloadTemplate} className="rounded-full bg-brand-900 px-4 py-2.5 text-sm font-bold text-white hover:bg-brand-800">
          Download sample Excel template
        </button>
        <button onClick={exportCsv} className="rounded-full bg-white px-4 py-2.5 text-sm font-bold text-brand-700 ring-1 ring-slate-300 hover:bg-slate-50">
          Export {listings.length} listings to CSV
        </button>
      </div>

      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          const f = e.dataTransfer.files?.[0];
          if (f) void handleFile(f);
        }}
        onClick={() => inputRef.current?.click()}
        className={`mt-6 cursor-pointer rounded-[20px] border-2 border-dashed p-10 text-center transition ${
          dragOver ? "border-brand-600 bg-brand-50" : "border-slate-300 bg-white hover:border-brand-400"
        }`}
      >
        <p className="text-lg font-bold text-slate-900">Drop your .xlsx or .csv file here</p>
        <p className="mt-1 text-sm text-slate-500">or click to choose a file from your computer</p>
        <input
          ref={inputRef}
          type="file"
          accept=".xlsx,.xls,.csv"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) void handleFile(f);
            e.target.value = "";
          }}
        />
        {fileName && <p className="mt-3 text-sm font-semibold text-brand-700">File: {fileName}</p>}
      </div>

      {error && <p className="mt-4 rounded-xl bg-red-50 p-4 text-sm font-semibold text-red-700 ring-1 ring-red-200">{error}</p>}

      {parsed.length > 0 && (
        <div className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-slate-900">
              Preview — {parsed.length} valid {parsed.length === 1 ? "row" : "rows"}
              {skipped > 0 && <span className="ml-2 text-sm font-semibold text-amber-700">({skipped} skipped — missing title, sector, size or price)</span>}
            </h2>
            <button
              onClick={() => {
                const n = importListings(parsed.map(({ rowNo: _rowNo, ...r }) => ({ ...r, status: "For Sale" as const })));
                setImported(n);
                setParsed([]);
              }}
              className="rounded-full bg-green-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-green-700"
            >
              Import to Listings
            </button>
          </div>
          <div className="mt-4 overflow-x-auto rounded-[20px] border border-slate-200 bg-white shadow-sm">
            <table className="w-full min-w-150 border-collapse text-left text-sm">
              <thead>
                <tr className="border-b-2 border-brand-900/20 bg-brand-900 text-white">
                  <th className="px-4 py-3 font-bold">Title</th>
                  <th className="px-4 py-3 font-bold">Type</th>
                  <th className="px-4 py-3 font-bold">Sector</th>
                  <th className="px-4 py-3 font-bold">Size</th>
                  <th className="px-4 py-3 font-bold">Price (PKR)</th>
                </tr>
              </thead>
              <tbody>
                {parsed.map((r) => (
                  <tr key={r.rowNo} className="border-b border-slate-200">
                    <td className="px-4 py-3 font-bold text-slate-900">{r.title}</td>
                    <td className="px-4 py-3 text-slate-700">{r.type}</td>
                    <td className="px-4 py-3 text-slate-700">{r.sector}</td>
                    <td className="px-4 py-3 text-slate-700">{r.size}</td>
                    <td className="whitespace-nowrap px-4 py-3 font-bold text-slate-900">{fmtPkr(r.pricePkr)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {imported > 0 && (
        <p className="mt-4 rounded-xl bg-green-50 p-4 text-sm font-semibold text-green-800 ring-1 ring-green-200">
          Imported {imported} {imported === 1 ? "listing" : "listings"}. See them on the Listings page.
        </p>
      )}
    </div>
  );
}
