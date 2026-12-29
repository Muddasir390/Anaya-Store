import Link from "next/link";
import { ArrowRight, Truck, Banknote, MessageCircle, RotateCcw, Sparkles } from "lucide-react";
import Hero from "@/components/Hero";
import Rail from "@/components/Rail";
import { SectionHead } from "@/components/WordReveal";
import Reveal from "@/components/Reveal";
import ProductCard from "@/components/ProductCard";
import AbayaArt from "@/components/AbayaArt";
import Image from "next/image";
import Tilt from "@/components/Tilt";
import { getCategories, getProducts, getSettings } from "@/lib/data";
import { getT } from "@/lib/i18n/server";
import { loc } from "@/lib/i18n";
import type { Metadata } from "next";
import { whatsappLink } from "@/lib/format";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return { title: { absolute: t("meta.home") }, description: t("meta.homeDesc") };
}

export default async function Home() {
  const [products, categories, settings, { t, locale }] = await Promise.all([getProducts(), getCategories(), getSettings(), getT()]);
  const features = [
    { icon: Truck, t: t("home.f1t"), d: t("home.f1d") },
    { icon: Banknote, t: t("home.f2t"), d: t("home.f2d") },
    { icon: MessageCircle, t: t("home.f3t"), d: t("home.f3d") },
    { icon: RotateCcw, t: t("home.f4t"), d: t("home.f4d") },
  ];
  const featured = (products.filter((p) => p.is_featured).length ? products.filter((p) => p.is_featured) : products).slice(0, 4);
  const newest = products.slice(0, 8);
  // Photos of our own stock.
  const real = [
    { src: "/collection/magenta-white-flowers.jpg", alt: t("home.real3") },
    { src: "/collection/charcoal-white-flowers.jpg", alt: t("home.real4") },
    { src: "/collection/rose-gold-flowers.jpg", alt: t("home.real1") },
    { src: "/collection/rust-leaf-embroidery.jpg", alt: t("home.real2") },
  ];
  const swatches = ["#141414", "#c9b08a", "#0f5c4a", "#c98a96"];

  return (
    <>
      <Hero />

      {/* Our own abayas */}
      <section className="container-x pt-16">
        <SectionHead eyebrow={t("home.real")} title={t("home.realTitle")} />
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {real.map((r) => (
            <div key={r.src} className="relative aspect-[3/4] overflow-hidden rounded-md bg-surface-2">
              <Image src={r.src} alt={r.alt} fill sizes="(min-width:768px) 25vw, 50vw" className="object-cover" />
            </div>
          ))}
        </div>
      </section>

      {/* Category tiles */}
      <section className="container-x py-16">
        <SectionHead eyebrow={t("home.collections")} title={t("home.find")} action={<Link href="/shop" className="link-underline hidden items-center gap-1 text-sm font-medium md:inline-flex">{t("home.viewAll")} <ArrowRight className="h-3.5 w-3.5 rtl:-scale-x-100" /></Link>} />
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {categories.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.08}>
              <Tilt max={6}>
                <Link href={`/shop?category=${c.slug}`} className="arch group relative block aspect-[3/4] overflow-hidden bg-surface-2">
                  {(() => { const cover = products.find((p) => p.category_id === c.id && p.images[0])?.images[0] ?? c.image_url; return cover ? <Image src={cover} alt="" fill sizes="(min-width:768px) 25vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-110" /> : <AbayaArt color={swatches[i % swatches.length]} seed={c.slug} className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-110" />; })()}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-3.5 text-white md:p-5">
                    <h3 className="font-display text-xl font-semibold md:text-2xl">{loc(c, "name", locale)}</h3>
                    <p className="mt-1 line-clamp-2 text-xs text-white/75">{loc(c, "description", locale)}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold tracking-wide opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100 rtl:group-hover:-translate-x-1">
                      {t("home.shopNow")} <ArrowRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                    </span>
                  </div>
                </Link>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Featured */}
      {featured.length > 0 && <section className="container-x py-12">
        <SectionHead eyebrow={t("home.mostLoved")} title={t("home.featuredTitle")} />
        <div className="mt-10"><Rail>{featured.map((p, i) => <div key={p.id} className="w-[64%] shrink-0 sm:w-[40%] lg:w-[calc(25%-1.15rem)]"><ProductCard product={p} index={i} /></div>)}</Rail></div>
      </section>}

      {/* Craft story */}
      <section className="lapis my-16">
        <div className="container-x grid items-center gap-12 py-20 md:grid-cols-2">
          <Reveal>
            <p className="eyebrow">{t("home.diff")}</p>
            <h2 className="mt-4 font-display text-4xl font-medium leading-tight md:text-6xl">
              {t("home.stitch")}
            </h2>
            <p className="mt-6 max-w-md leading-relaxed opacity-75">
              {t("home.stitchText")}
            </p>
            <ul className="mt-8 space-y-3 text-sm">
              {[t("home.b1"), t("home.b2"), t("home.b3")].map((x) => (
                <li key={x} className="flex items-center gap-3"><Sparkles className="h-4 w-4 text-gold" />{x}</li>
              ))}
            </ul>
            <Link href="/about" className="btn btn-ghost mt-9">{t("home.readStory")}</Link>
          </Reveal>
          <Reveal delay={0.15} className="relative mx-auto w-full max-w-sm">
            <Tilt max={5}><div className="relative aspect-[4/5] overflow-hidden rounded-md "><Image src="/demo/lookbook-villa.jpg" alt={t("home.storyAlt")} fill sizes="(min-width:768px) 24rem, 90vw" className="object-cover" /></div></Tilt>
          </Reveal>
        </div>
      </section>

      {/* New arrivals */}
      {newest.length > 4 && (
        <section className="container-x py-12">
          <SectionHead eyebrow={t("home.justLanded")} title={t("home.newArrivals")} action={<Link href="/shop" className="btn btn-ghost hidden md:inline-flex">{t("home.shopAll")}</Link>} />
          <div className="mt-10"><Rail>{newest.map((p, i) => <div key={p.id} className="w-[64%] shrink-0 sm:w-[40%] lg:w-[calc(25%-1.15rem)]"><ProductCard product={p} index={i} /></div>)}</Rail></div>
        </section>
      )}

      {/* Features */}
      <section className="container-x py-16">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {features.map((f, i) => (
            <Reveal key={f.t} delay={i * 0.07} className="card p-6 text-center transition hover:-translate-y-1 hover:border-gold">
              <f.icon className="mx-auto h-7 w-7 text-gold" strokeWidth={1.4} />
              <h3 className="mt-4 font-display text-xl font-semibold">{f.t}</h3>
              <p className="mt-1 text-xs text-muted">{f.d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="container-x pb-8 pt-12">
        <Reveal className="relative overflow-hidden rounded-md border border-line bg-surface-2 p-10 text-center md:p-16">
          <h2 className="relative font-display text-4xl font-medium md:text-5xl">{t("home.notSure")}</h2>
          <p className="relative mx-auto mt-4 max-w-md text-muted">{t("home.notSureText")}</p>
          <a href={whatsappLink(settings.whatsapp_number, t("home.waMsg"))} target="_blank" rel="noreferrer" className="btn btn-wa relative mt-8 px-8 py-4">
            <MessageCircle className="h-5 w-5" /> {t("home.chatWa")}
          </a>
        </Reveal>
      </section>
    </>
  );
}
