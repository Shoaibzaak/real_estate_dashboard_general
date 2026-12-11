"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { SEED_CLIENTS, SEED_LEADS, SEED_LISTINGS, SEED_THREADS } from "./seed";
import { uid } from "./format";
import type { Client, Lead, LeadStage, Listing, Thread } from "./types";

const STORAGE_KEY = "estatecrm-demo-v1";

interface StoredState {
  listings: Listing[];
  leads: Lead[];
  threads: Thread[];
  clients: Client[];
}

interface CrmStore extends StoredState {
  addListing: (l: Omit<Listing, "id">) => void;
  updateListing: (id: string, patch: Partial<Listing>) => void;
  deleteListing: (id: string) => void;
  importListings: (rows: Omit<Listing, "id">[]) => number;
  updateLeadStage: (id: string, stage: LeadStage) => void;
  addMessage: (threadId: string, text: string) => void;
  markThreadRead: (threadId: string) => void;
  simulateWhatsApp: () => string;
  resetDemo: () => void;
}

const CrmContext = createContext<CrmStore | null>(null);

function loadStored(): StoredState | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredState;
    if (!Array.isArray(parsed.listings) || !Array.isArray(parsed.leads) || !Array.isArray(parsed.threads)) return null;
    return { ...parsed, clients: Array.isArray(parsed.clients) ? parsed.clients : SEED_CLIENTS };
  } catch {
    return null;
  }
}

const SIMULATED_BUYERS: Array<{ name: string; phone: string; interest: string; budgetPkr: number; text: string }> = [
  { name: "Adeel Raza", phone: "+92 300 5566778", interest: "5 Marla plot, Sector B", budgetPkr: 4500000, text: "Assalam o Alaikum, I need a 5 Marla plot in Sector B. What is the rate?" },
  { name: "Sana Tariq", phone: "+92 321 8899001", interest: "10 Marla plot, Sector G", budgetPkr: 10000000, text: "Hi, do you have a 10 Marla plot in Sector G? My budget is 1 crore." },
  { name: "Imran Sheikh", phone: "+92 333 1122334", interest: "1 Kanal house, Sector J", budgetPkr: 25000000, text: "Assalam o Alaikum, I am looking for a 1 Kanal house in Sector J." },
  { name: "Nadia Hussain", phone: "+92 345 6677889", interest: "5 Marla plot, Sector A", budgetPkr: 5200000, text: "Hello, what is the live rate of a 5 Marla plot in Sector A?" },
];

export function CrmProvider({ children }: { children: ReactNode }) {
  const [listings, setListings] = useState<Listing[]>(SEED_LISTINGS);
  const [leads, setLeads] = useState<Lead[]>(SEED_LEADS);
  const [threads, setThreads] = useState<Thread[]>(SEED_THREADS);
  const [clients, setClients] = useState<Client[]>(SEED_CLIENTS);
  const loadedRef = useRef(false);
  const simIndexRef = useRef(0);

  // Load saved demo state once on mount (client only — avoids hydration mismatch).
  useEffect(() => {
    const stored = loadStored();
    if (stored) {
      setListings(stored.listings);
      setLeads(stored.leads);
      setThreads(stored.threads);
      setClients(stored.clients);
    }
    loadedRef.current = true;
  }, []);

  // Persist every change to localStorage.
  useEffect(() => {
    if (!loadedRef.current) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ listings, leads, threads, clients }));
    } catch {
      // Storage full or unavailable — demo keeps working in memory.
    }
  }, [listings, leads, threads, clients]);

  const addListing = useCallback((l: Omit<Listing, "id">) => {
    setListings((prev) => [{ ...l, id: uid("l") }, ...prev]);
  }, []);

  const updateListing = useCallback((id: string, patch: Partial<Listing>) => {
    setListings((prev) => prev.map((l) => (l.id === id ? { ...l, ...patch } : l)));
  }, []);

  const deleteListing = useCallback((id: string) => {
    setListings((prev) => prev.filter((l) => l.id !== id));
  }, []);

  const importListings = useCallback((rows: Omit<Listing, "id">[]) => {
    const withIds = rows.map((r) => ({ ...r, id: uid("l") }));
    setListings((prev) => [...withIds, ...prev]);
    return withIds.length;
  }, []);

  const updateLeadStage = useCallback((id: string, stage: LeadStage) => {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, stage } : l)));
  }, []);

  const addMessage = useCallback((threadId: string, text: string) => {
    const msg = { id: uid("m"), from: "agent" as const, text, time: "Just now" };
    setThreads((prev) =>
      prev.map((t) => (t.id === threadId ? { ...t, messages: [...t.messages, msg], lastTime: "Just now" } : t)),
    );
  }, []);

  const markThreadRead = useCallback((threadId: string) => {
    setThreads((prev) => prev.map((t) => (t.id === threadId ? { ...t, unread: false } : t)));
  }, []);

  const simulateWhatsApp = useCallback(() => {
    const buyer = SIMULATED_BUYERS[simIndexRef.current % SIMULATED_BUYERS.length];
    simIndexRef.current += 1;
    const leadId = uid("d");
    const threadId = uid("t");
    const now = new Date().toISOString().slice(0, 10);
    const newLead: Lead = {
      id: leadId, name: buyer.name, phone: buyer.phone, source: "WhatsApp",
      interest: buyer.interest, budgetPkr: buyer.budgetPkr, stage: "New", date: now,
      notes: "Simulated incoming WhatsApp query (demo).",
    };
    const newThread: Thread = {
      id: threadId, leadId, channel: "WhatsApp", name: buyer.name, phone: buyer.phone,
      unread: true, lastTime: "Just now",
      messages: [{ id: uid("m"), from: "client", text: buyer.text, time: "Just now" }],
    };
    setLeads((prev) => [newLead, ...prev]);
    setThreads((prev) => [newThread, ...prev]);
    return threadId;
  }, []);

  const resetDemo = useCallback(() => {
    setListings(SEED_LISTINGS);
    setLeads(SEED_LEADS);
    setThreads(SEED_THREADS);
    setClients(SEED_CLIENTS);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const value = useMemo<CrmStore>(
    () => ({
      listings, leads, threads, clients,
      addListing, updateListing, deleteListing, importListings,
      updateLeadStage, addMessage, markThreadRead, simulateWhatsApp, resetDemo,
    }),
    [listings, leads, threads, clients, addListing, updateListing, deleteListing, importListings, updateLeadStage, addMessage, markThreadRead, simulateWhatsApp, resetDemo],
  );

  return <CrmContext.Provider value={value}>{children}</CrmContext.Provider>;
}

export function useCrm(): CrmStore {
  const ctx = useContext(CrmContext);
  if (!ctx) throw new Error("useCrm must be used inside CrmProvider");
  return ctx;
}
