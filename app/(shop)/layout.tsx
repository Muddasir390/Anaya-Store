import AnnouncementBar from "@/components/AnnouncementBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import WhatsAppFab from "@/components/WhatsAppFab";
import ScrollExtras from "@/components/ScrollExtras";
import SampleNotice from "@/components/SampleNotice";
import { LocaleProvider } from "@/components/Locale";
import { getSettings } from "@/lib/data";
import { getT } from "@/lib/i18n/server";
import { loc } from "@/lib/i18n";
import { CURRENCY, SHOW_PRICES, SHOW_SAMPLE_NOTICE } from "@/lib/config";

/** While prices are hidden, drop the parts of the announcement ("A · B") that quote an amount. */
const announcementText = (s: string) =>
  SHOW_PRICES ? s : s.split("·").filter((part) => !part.includes(CURRENCY)).map((part) => part.trim()).join(" · ");

export const dynamic = "force-dynamic";

export default async function ShopLayout({ children }: LayoutProps<"/">) {
  const [settings, { locale, dir }] = await Promise.all([getSettings(), getT()]);
  return (
    <LocaleProvider locale={locale}>
      <div lang={locale} dir={dir} className={`flex min-h-dvh flex-1 flex-col ${locale === "ur" ? "ur" : ""}`}>
        {/* pointed-arch shape used by the .arch class */}
        <svg aria-hidden width="0" height="0" className="absolute"><clipPath id="arch" clipPathUnits="objectBoundingBox"><path d="M0 1V.32C0 .17 .28 .1 .5 0 .72 .1 1 .17 1 .32V1Z" /></clipPath></svg>
        <AnnouncementBar text={announcementText(loc(settings, "announcement", locale))} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer settings={settings} />
        <CartDrawer settings={settings} />
        <WhatsAppFab number={settings.whatsapp_number} />
        <ScrollExtras />
        {SHOW_SAMPLE_NOTICE && <SampleNotice />}
      </div>
    </LocaleProvider>
  );
}
