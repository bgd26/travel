import type { Metadata, Viewport } from "next";
import "./globals.css";
import { getLang } from "@/lib/i18n";

export const metadata: Metadata = {
  title: {
    default: "BGD26 Tours & Travels ERP — Travel operations, without the spreadsheets",
    template: "%s · BGD26 Tours & Travels ERP",
  },
  description:
    "A modular travel agency ERP for tours, hotels, visas, Hajj and Umrah, CRM, finance and operations.",
  applicationName: "BGD26 Tours & Travels ERP",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b74de",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = await getLang();
  return (
    <html lang={lang}>
      <body className="min-h-screen bg-page font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
