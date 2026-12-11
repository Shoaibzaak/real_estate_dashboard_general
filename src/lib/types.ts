export type ListingType = "Plot" | "House" | "File";
export type ListingStatus = "For Sale" | "Sold";

export interface Listing {
  id: string;
  title: string;
  type: ListingType;
  sector: string;
  size: string;
  pricePkr: number;
  status: ListingStatus;
}

export type LeadStage = "New" | "Contacted" | "Viewing Booked" | "Won" | "Lost";
export type LeadSource = "WhatsApp" | "Facebook" | "Website";

export interface Lead {
  id: string;
  name: string;
  phone: string;
  source: LeadSource;
  interest: string;
  budgetPkr: number;
  stage: LeadStage;
  date: string;
  notes: string;
}

export interface ChatMessage {
  id: string;
  from: "client" | "agent";
  text: string;
  time: string;
}

export interface Thread {
  id: string;
  leadId: string;
  channel: "WhatsApp" | "Facebook";
  name: string;
  phone: string;
  unread: boolean;
  lastTime: string;
  messages: ChatMessage[];
}

export interface Client {
  id: string;
  agency: string;
  owner: string;
  city: string;
  plan: "Starter" | "Growth" | "Pro";
  setupFeePkr: number;
  monthlyPkr: number;
  status: "Active" | "Trial" | "Paused";
}

export const LEAD_STAGES: LeadStage[] = ["New", "Contacted", "Viewing Booked", "Won", "Lost"];

export const STAGE_COLORS: Record<LeadStage, string> = {
  New: "bg-sky-100 text-sky-800",
  Contacted: "bg-amber-100 text-amber-800",
  "Viewing Booked": "bg-violet-100 text-violet-800",
  Won: "bg-green-100 text-green-800",
  Lost: "bg-slate-200 text-slate-600",
};
