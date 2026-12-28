"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import HeroVideo from "./HeroVideo";
import Magnetic from "./Magnetic";
import CountUp from "./CountUp";
import { useT } from "./Locale";

export default function Hero() {
  const { t, rtl } = useT();

  return (
    <section className="lapis relative overflow-hidden">
      <div aria-hidden className="star-tiles pointer-events-none absolute inset-0" />
      <div className="container-x relative grid items-center gap-14 py-14 md:grid-cols-[1.1fr_1fr] md:py-20">
        <div>
          <p className="eyebrow">{t("hero.eyebrow")}</p>
          <h1 className={`mt-5 font-display font-medium ${rtl ? "text-[clamp(2.6rem,6.4vw,4.8rem)]" : "text-[clamp(3.2rem,7.6vw,6.2rem)] leading-[1.02]"}`}>
            <span className="block">{t("hero.l1")}</span>
            <span className="block">{t("hero.l2")}</span>
            <span className="block">{t("hero.l3")}</span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted">{t("hero.text")}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Magnetic>
              <Link href="/shop" className="btn btn-gold group px-8 py-4">
                {t("hero.cta")}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
              </Link>
            </Magnetic>
            <Link href="/about" className="btn btn-ghost px-7 py-4">{t("hero.story")}</Link>
          </div>
          <dl className="mt-10 flex gap-10 text-sm">
            <div><dt dir="ltr" className="font-display text-3xl font-medium"><CountUp to={500} suffix="+" /></dt><dd className="text-muted">{t("hero.clients")}</dd></div>
            <div><dt className="font-display text-3xl font-medium"><CountUp to={100} suffix="%" /></dt><dd className="text-muted">{t("hero.fabric")}</dd></div>
            <div><dt className="font-display text-3xl font-medium">{t("hero.cod")}</dt><dd className="text-muted">{t("hero.codText")}</dd></div>
          </dl>
        </div>
        <HeroVideo src="/video/hero-abayas.mp4" poster="/demo/lookbook-desert.jpg" href="/shop" caption={t("hero.caption")} />
      </div>
    </section>
  );
}
