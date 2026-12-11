import type { Metadata } from "next";
import { CrmProvider } from "@/lib/store";
import Sidebar from "@/components/Sidebar";
import "./globals.css";

export const metadata: Metadata = {
  title: "EstateCRM — Real Estate CRM Dashboard (Demo)",
  description:
    "Demo all-in-one CRM for real estate agencies: listings, Excel upload, leads pipeline, WhatsApp and Facebook inbox. Dummy data only.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CrmProvider>
          <Sidebar />
          <main className="min-h-screen lg:pl-64">
            <div className="mx-auto max-w-6xl px-4 py-6 md:px-8 md:py-8">{children}</div>
          </main>
        </CrmProvider>
      </body>
    </html>
  );
}
