import type { Metadata } from "next";
import { DM_Mono, Fraunces, Karla } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LampLayer } from "@/components/layout/LampLayer";
import { DemoBadge } from "@/components/layout/DemoBadge";
import "./globals.css";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const karla = Karla({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const mono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://luciano-demo.local"),
  title: { default: "Gaststätte Luciano · Nilkheim", template: "%s · Luciano" },
  description: "Deutsch-italienische Küche, Steinofenpizza und Biergarten in Aschaffenburg-Nilkheim.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="de" className={`${fraunces.variable} ${karla.variable} ${mono.variable}`}><body><a className="skip-link" href="#inhalt">Zum Inhalt</a><LampLayer /><Header /><main id="inhalt">{children}</main><Footer /><DemoBadge /></body></html>;
}
