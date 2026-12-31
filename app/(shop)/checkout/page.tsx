import type { Metadata } from "next";
import Link from "next/link";
import CheckoutForm from "@/components/CheckoutForm";
import { CHECKOUT_OPEN } from "@/lib/config";
import { getSettings } from "@/lib/data";
import { getT } from "@/lib/i18n/server";

export const dynamic = "force-dynamic";
export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return { title: t("meta.checkout"), robots: { index: false } };
}

export default async function CheckoutPage() {
  const [settings, { t }] = await Promise.all([getSettings(), getT()]);
  if (!CHECKOUT_OPEN)
    return (
      <div className="container-x py-24 text-center">
        <h1 className="font-display text-4xl font-medium md:text-5xl">{t("closed.title")}</h1>
        <p className="mx-auto mt-4 max-w-md leading-relaxed text-muted">{t("closed.text")}</p>
        <Link href="/shop" className="btn btn-gold mt-8">{t("co.browse")}</Link>
      </div>
    );
  return (
    <div className="container-x pt-10 pb-8">
      <p className="eyebrow">{t("co.eyebrow")}</p>
      <h1 className="mt-3 font-display text-5xl font-medium md:text-6xl">{t("co.title")}</h1>
      <CheckoutForm settings={settings} />
    </div>
  );
}
