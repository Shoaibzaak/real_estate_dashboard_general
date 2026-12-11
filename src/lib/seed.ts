import type { Client, Lead, Listing, Thread } from "./types";

/**
 * Demo seed data. Everything here is invented for the demo — no real people,
 * no real listings, nothing connected to any website, WhatsApp or Facebook.
 * The sample agency is "Demo Realty", DHA Gujranwala.
 */

export const SEED_LISTINGS: Listing[] = [
  { id: "l1", title: "5 Marla Residential Plot — Sector A", type: "Plot", sector: "Sector A", size: "5 Marla", pricePkr: 5000000, status: "For Sale" },
  { id: "l2", title: "10 Marla Residential Plot — Sector B", type: "Plot", sector: "Sector B", size: "10 Marla", pricePkr: 8000000, status: "For Sale" },
  { id: "l3", title: "1 Kanal House — Sector G", type: "House", sector: "Sector G", size: "1 Kanal", pricePkr: 28000000, status: "For Sale" },
  { id: "l4", title: "5 Marla Plot — Sector C", type: "Plot", sector: "Sector C", size: "5 Marla", pricePkr: 4200000, status: "For Sale" },
  { id: "l5", title: "10 Marla Plot — Sector J", type: "Plot", sector: "Sector J", size: "10 Marla", pricePkr: 8500000, status: "For Sale" },
  { id: "l6", title: "4 Marla Commercial Plot — CZ-2 South", type: "Plot", sector: "Commercial Zone 2", size: "4 Marla", pricePkr: 27500000, status: "For Sale" },
  { id: "l7", title: "1 Kanal Plot — Sector L", type: "Plot", sector: "Sector L", size: "1 Kanal", pricePkr: 15000000, status: "Sold" },
  { id: "l8", title: "10 Marla House — Sector Q", type: "House", sector: "Sector Q", size: "10 Marla", pricePkr: 16500000, status: "For Sale" },
  { id: "l9", title: "5 Marla File — Sector A", type: "File", sector: "Sector A", size: "5 Marla", pricePkr: 4800000, status: "For Sale" },
  { id: "l10", title: "8 Marla Plot — Sector K", type: "Plot", sector: "Sector K", size: "8 Marla", pricePkr: 5200000, status: "For Sale" },
  { id: "l11", title: "2 Kanal Plot — Sector M", type: "Plot", sector: "Sector M", size: "2 Kanal", pricePkr: 20000000, status: "For Sale" },
  { id: "l12", title: "4 Marla Commercial Plot — CZ-1", type: "Plot", sector: "Commercial Zone 1", size: "4 Marla", pricePkr: 23000000, status: "For Sale" },
];

export const SEED_LEADS: Lead[] = [
  { id: "d1", name: "Ahmed Raza", phone: "+92 300 1112233", source: "WhatsApp", interest: "5 Marla plot, Sector A", budgetPkr: 5000000, stage: "New", date: "2026-12-12", notes: "Asked for the live rate of a 5 Marla plot in Sector A. Wants to visit this week." },
  { id: "d2", name: "Bilal Hussain", phone: "+92 321 4455667", source: "WhatsApp", interest: "10 Marla plot, Sector J", budgetPkr: 9000000, stage: "Contacted", date: "2026-12-11", notes: "Cash buyer. Sent him the Sector J options, waiting for his reply." },
  { id: "d3", name: "Fatima Noor", phone: "+92 333 7788990", source: "Facebook", interest: "1 Kanal house, Sector G", budgetPkr: 30000000, stage: "Viewing Booked", date: "2026-12-11", notes: "Viewing booked for Saturday 4pm. Family of 5, wants a corner house if possible." },
  { id: "d4", name: "Usman Ghani", phone: "+92 345 9988776", source: "WhatsApp", interest: "Commercial plot, CZ-2", budgetPkr: 25000000, stage: "New", date: "2026-12-10", notes: "Investor. Asked about rental yield on commercial plots." },
  { id: "d5", name: "Ayesha Khan", phone: "+92 312 2233445", source: "Website", interest: "5 Marla plot, Sector C", budgetPkr: 4500000, stage: "Contacted", date: "2026-12-10", notes: "Came from the website form. Prefers a plot near the main boulevard." },
  { id: "d6", name: "Hassan Ali", phone: "+92 301 6677889", source: "Facebook", interest: "10 Marla house, Sector Q", budgetPkr: 17000000, stage: "Won", date: "2026-12-09", notes: "Token paid. Deal closed on the Sector Q house." },
  { id: "d7", name: "Maryam Siddiqui", phone: "+92 334 5566778", source: "WhatsApp", interest: "8 Marla plot, Sector K", budgetPkr: 5500000, stage: "Viewing Booked", date: "2026-12-09", notes: "Wants to see the plot on Sunday morning with her husband." },
  { id: "d8", name: "Zainab Tariq", phone: "+92 322 3344556", source: "Website", interest: "5 Marla file, Sector A", budgetPkr: 5000000, stage: "Lost", date: "2026-12-08", notes: "Bought from another dealer. Keep in touch for next time." },
];

export const SEED_THREADS: Thread[] = [
  {
    id: "t1", leadId: "d1", channel: "WhatsApp", name: "Ahmed Raza", phone: "+92 300 1112233", unread: true, lastTime: "10:42 AM",
    messages: [
      { id: "m1", from: "client", text: "Assalam o Alaikum, I want a 5 Marla plot in Sector A. What is the current rate?", time: "10:38 AM" },
      { id: "m2", from: "agent", text: "Walaikum Assalam! Sector A 5 Marla is PKR 45–55 lakh right now. What is your budget?", time: "10:40 AM" },
      { id: "m3", from: "client", text: "My budget is 50 lakh. Can I visit this week?", time: "10:42 AM" },
    ],
  },
  {
    id: "t2", leadId: "d2", channel: "WhatsApp", name: "Bilal Hussain", phone: "+92 321 4455667", unread: false, lastTime: "Yesterday",
    messages: [
      { id: "m1", from: "client", text: "Do you have a 10 Marla plot in Sector J?", time: "Yesterday" },
      { id: "m2", from: "agent", text: "Yes, we have one at PKR 85 lakh, facing park. Shall I send you the location?", time: "Yesterday" },
      { id: "m3", from: "client", text: "Please send it. I will check and let you know.", time: "Yesterday" },
    ],
  },
  {
    id: "t3", leadId: "d4", channel: "WhatsApp", name: "Usman Ghani", phone: "+92 345 9988776", unread: true, lastTime: "9:15 AM",
    messages: [
      { id: "m1", from: "client", text: "What is the rate of a commercial plot in CZ-2?", time: "9:15 AM" },
    ],
  },
  {
    id: "t4", leadId: "d7", channel: "WhatsApp", name: "Maryam Siddiqui", phone: "+92 334 5566778", unread: false, lastTime: "Yesterday",
    messages: [
      { id: "m1", from: "client", text: "I need an 8 Marla plot in Sector K for my family.", time: "Yesterday" },
      { id: "m2", from: "agent", text: "We have a good option at PKR 52 lakh. Sunday morning viewing is fine — I will book it for you.", time: "Yesterday" },
    ],
  },
  {
    id: "t5", leadId: "d3", channel: "Facebook", name: "Fatima Noor", phone: "+92 333 7788990", unread: false, lastTime: "Yesterday",
    messages: [
      { id: "m1", from: "client", text: "Hi, I saw your post about the 1 Kanal house in Sector G. Is it still available?", time: "Yesterday" },
      { id: "m2", from: "agent", text: "Yes, it is available at PKR 2.8 crore. Would you like to book a viewing for Saturday 4pm?", time: "Yesterday" },
      { id: "m3", from: "client", text: "Yes please, Saturday 4pm works for us.", time: "Yesterday" },
    ],
  },
  {
    id: "t6", leadId: "d6", channel: "Facebook", name: "Hassan Ali", phone: "+92 301 6677889", unread: false, lastTime: "2 days ago",
    messages: [
      { id: "m1", from: "client", text: "I am interested in the 10 Marla house in Sector Q.", time: "2 days ago" },
      { id: "m2", from: "agent", text: "It is PKR 1.65 crore. The token amount is 5 lakh to confirm.", time: "2 days ago" },
      { id: "m3", from: "client", text: "Done, I have paid the token.", time: "2 days ago" },
    ],
  },
];

/** Sample client agencies for the multi-agency selling model. */
export const SEED_CLIENTS: Client[] = [
  { id: "c1", agency: "Demo Realty", owner: "Zahid Khan", city: "Gujranwala", plan: "Pro", setupFeePkr: 75000, monthlyPkr: 20000, status: "Active" },
  { id: "c2", agency: "BAAB Real Estate", owner: "Khawaja Shoaib Lone", city: "Gujranwala", plan: "Growth", setupFeePkr: 50000, monthlyPkr: 15000, status: "Active" },
  { id: "c3", agency: "City Homes", owner: "Ahmed Malik", city: "Lahore", plan: "Starter", setupFeePkr: 50000, monthlyPkr: 15000, status: "Trial" },
  { id: "c4", agency: "Green Town Estate", owner: "Sara Iqbal", city: "Islamabad", plan: "Growth", setupFeePkr: 50000, monthlyPkr: 15000, status: "Paused" },
];

/** Suggested selling prices for new client agencies. */
export const PLAN_PRICING = [
  { plan: "Starter", setupFeePkr: 50000, monthlyPkr: 15000, features: ["Listings + Excel upload", "WhatsApp inbox", "Up to 100 leads / month"] },
  { plan: "Growth", setupFeePkr: 50000, monthlyPkr: 20000, features: ["Everything in Starter", "Facebook inbox", "Pipeline + follow-ups", "Up to 500 leads / month"] },
  { plan: "Pro", setupFeePkr: 75000, monthlyPkr: 30000, features: ["Everything in Growth", "AI agent replies", "Multi-user team seats", "Unlimited leads"] },
];

/** Dummy leads-per-day for the dashboard bar chart (last 7 days). */
export const SEED_LEADS_PER_DAY = [
  { day: "Sat", leads: 2 },
  { day: "Sun", leads: 1 },
  { day: "Mon", leads: 3 },
  { day: "Tue", leads: 2 },
  { day: "Wed", leads: 4 },
  { day: "Thu", leads: 3 },
  { day: "Fri", leads: 5 },
];
