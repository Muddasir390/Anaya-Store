import type { Metadata, Viewport } from "next";
import { Manrope, Noto_Naskh_Arabic, Reem_Kufi } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import { SITE_URL } from "@/lib/config";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });
// Kufic display face covering Latin and Arabic script; only the Latin file is preloaded.
const kufi = Reem_Kufi({ variable: "--font-kufi", subsets: ["latin"] });
// The Urdu text font is large, so it is not preloaded: the browser fetches it only when used.
const naskh = Noto_Naskh_Arabic({ variable: "--font-naskh", subsets: ["arabic"], weight: ["400", "500", "600", "700"], display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Anaya — Modern Abayas, Crafted with Grace",
    template: "%s · Anaya Abayas",
  },
  description:
    "Discover Anaya's collection of premium abayas — everyday, occasion and embroidered designs. Order online, confirm on WhatsApp, delivered to your door.",
  openGraph: { type: "website", siteName: "Anaya Abayas" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a1433" },
  ],
};

// Runs before first paint so there is no light/dark flash.
const themeScript = `(function(){try{var t=localStorage.getItem('anaya.theme');if(!t){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='light'}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${manrope.variable} ${kufi.variable} ${naskh.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh flex flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
