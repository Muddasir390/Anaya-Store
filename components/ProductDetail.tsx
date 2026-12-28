"use client";

import Link from "next/link";
import { useState } from "react";
import { useMotionTemplate, type MotionValue } from "motion/react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { Check, ChevronDown, Heart, MessageCircle, Minus, Plus, Ruler, ShoppingBag, ZoomIn } from "lucide-react";
import ProductImage from "./ProductImage";
import AbayaArt from "./AbayaArt";
import Image from "next/image";
import { useStore } from "./Providers";
import { SHOW_PRICES } from "@/lib/config";
import { discountPct, money, whatsappLink } from "@/lib/format";
import { loc } from "@/lib/i18n";
import { useT } from "./Locale";
import type { Product } from "@/lib/types";

function useTransformOrigin(x: MotionValue<number>, y: MotionValue<number>) {
  return useMotionTemplate`${x}% ${y}%`;
}

export default function ProductDetail({ product, whatsapp }: { product: Product; whatsapp: string }) {
  const { add, wishlist, toggleWish, hydrated, setOpen } = useStore();
  const { t, locale } = useT();
  const name = loc(product, "name", locale);

  // Hover-to-zoom: the photo scales up under the cursor and pans with it. Motion values only → no re-renders.
  const reduce = useReducedMotion();
  const zoom = useSpring(1, { stiffness: 180, damping: 24 });
  const ox = useMotionValue(50);
  const oy = useMotionValue(50);
  const origin = useTransformOrigin(ox, oy);
  const [zoomed, setZoomed] = useState(false);
  const ZOOM = 2.3;
  const [size, setSize] = useState<string | null>(null);
  const [colorIdx, setColorIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [shot, setShot] = useState(0);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);
  const [openAcc, setOpenAcc] = useState<string | null>("details");

  const color = product.colors[colorIdx] ?? null;
  const soldOut = product.stock <= 0;
  const off = SHOW_PRICES ? discountPct(product.price, product.compare_at_price) : 0;
  const liked = hydrated && wishlist.includes(product.id);
  const shots = product.images.length ? product.images : [null, null, null];

  function addToBag(buyNow = false) {
    if (product.sizes.length && !size) {
      setError(t("pd.chooseSize"));
      return;
    }
    setError("");
    add(product, { size, color, quantity: qty });
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
    if (buyNow) setOpen(false);
  }

  const askText = t(SHOW_PRICES ? "pd.waMsg" : "pd.waMsgNoPrice", { name, price: money(product.price), url: typeof window !== "undefined" ? window.location.href : "" });

  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
      {/* Gallery */}
      <div className="grid gap-3 md:grid-cols-[5rem_1fr]">
        <div className="order-2 flex gap-3 md:order-1 md:flex-col">
          {shots.map((s, i) => (
            <button key={i} onClick={() => setShot(i)} aria-label={t("pd.viewImage", { n: i + 1 })} className={`relative aspect-[3/4] w-20 shrink-0 overflow-hidden rounded-md border transition ${shot === i ? "border-gold ring-2 ring-gold/30" : "border-line opacity-70 hover:opacity-100"}`}>
              {s ? <Image src={s} alt="" fill sizes="80px" className="object-cover" /> : <AbayaArt color={product.colors[i % Math.max(product.colors.length, 1)]?.hex} seed={product.id + i} className="absolute inset-0 h-full w-full" />}
            </button>
          ))}
        </div>
        <div
          className={`relative order-1 aspect-[3/4] overflow-hidden rounded-md border border-line bg-surface-2 md:order-2 ${zoomed ? "cursor-zoom-out" : "cursor-zoom-in"} touch-pan-y`}
          onPointerEnter={(e) => { if (e.pointerType === "mouse" && !reduce) { zoom.set(ZOOM); setZoomed(true); } }}
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            ox.set(((e.clientX - r.left) / r.width) * 100);
            oy.set(((e.clientY - r.top) / r.height) * 100);
          }}
          onPointerLeave={(e) => { if (e.pointerType === "mouse") { zoom.set(1); setZoomed(false); } }}
          onClick={(e) => {
            // touch / pen: tap toggles zoom at the tapped point
            if ((e as unknown as PointerEvent).pointerType === "mouse") return;
            const r = e.currentTarget.getBoundingClientRect();
            ox.set(((e.clientX - r.left) / r.width) * 100);
            oy.set(((e.clientY - r.top) / r.height) * 100);
            const next = !zoomed;
            zoom.set(next ? ZOOM : 1);
            setZoomed(next);
          }}
        >
          <motion.div className="absolute inset-0" style={{ scale: zoom, transformOrigin: origin, willChange: "transform" }}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={`${shot}-${product.images.length ? "" : colorIdx}`} className="absolute inset-0" initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
              {product.images.length ? (
                <ProductImage product={product} index={shot} sizes="(min-width:1024px) 1000px, 100vw" priority />
              ) : (
                <AbayaArt color={color?.hex} seed={product.id + shot} className="h-full w-full" />
              )}
            </motion.div>
          </AnimatePresence>
          </motion.div>
          <span className={`pointer-events-none absolute bottom-3 end-3 flex items-center gap-1.5 rounded-[3px] bg-bg/80 px-3 py-1.5 text-[11px] font-semibold backdrop-blur transition-opacity duration-300 ${zoomed ? "opacity-0" : "opacity-100"}`}>
            <ZoomIn className="h-3.5 w-3.5 text-gold" /> {t("pd.zoom")}
          </span>
          {off > 0 && <span dir="ltr" className="absolute start-4 top-4 rounded-[3px] bg-gold px-3 py-1 text-xs font-bold text-on-gold">−{off}%</span>}
        </div>
      </div>

      {/* Info */}
      <div className="lg:pt-4">
        <p className="eyebrow">{loc(product, "tagline", locale) || "Anaya"}</p>
        <h1 className="mt-3 font-display text-5xl font-medium leading-[1.02] md:text-6xl">{name}</h1>
        {SHOW_PRICES && <div className="mt-5 flex items-baseline gap-3">
          <span className="text-3xl font-semibold">{money(product.price)}</span>
          {product.compare_at_price && product.compare_at_price > product.price && <span className="text-lg text-muted line-through">{money(product.compare_at_price)}</span>}
        </div>}
        <p className="mt-6 leading-relaxed text-muted">{loc(product, "description", locale)}</p>

        {product.colors.length > 0 && (
          <div className="mt-8">
            <p className="label">{t("pd.colour")} — <span className="text-fg">{color?.name}</span></p>
            <div className="flex gap-3">
              {product.colors.map((c, i) => (
                <button key={c.name} onClick={() => setColorIdx(i)} aria-label={c.name} aria-pressed={i === colorIdx} className={`h-9 w-9 rounded-md border-2 p-0.5 transition ${i === colorIdx ? "border-gold" : "border-transparent hover:border-line"}`}>
                  <span className="block h-full w-full rounded-full border border-line" style={{ background: c.hex }} />
                </button>
              ))}
            </div>
          </div>
        )}

        {product.sizes.length > 0 && (
          <div className="mt-7">
            <div className="flex items-center justify-between">
              <p className="label">{t("pd.size")}</p>
              <Link href="/size-guide" className="flex items-center gap-1 text-xs text-gold link-underline"><Ruler className="h-3.5 w-3.5" /> {t("pd.sizeGuide")}</Link>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button key={s} onClick={() => { setSize(s); setError(""); }} aria-pressed={size === s} className={`h-11 min-w-12 rounded-md border px-4 text-sm font-medium transition ${size === s ? "border-gold bg-gold text-on-gold" : "border-line hover:border-gold"}`}>{s}</button>
              ))}
            </div>
            {error && <p role="alert" className="mt-2 text-sm text-danger">{error}</p>}
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <div dir="ltr" className="flex items-center rounded-md border border-line">
            <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label={t("pd.dec")} className="grid h-12 w-12 place-items-center"><Minus className="h-4 w-4" /></button>
            <span className="w-8 text-center font-semibold">{qty}</span>
            <button onClick={() => setQty((q) => Math.min(Math.min(10, product.stock || 10), q + 1))} aria-label={t("pd.inc")} className="grid h-12 w-12 place-items-center"><Plus className="h-4 w-4" /></button>
          </div>
          <button disabled={soldOut} onClick={() => addToBag()} className="btn btn-gold min-w-[12rem] flex-1 !py-4">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={added ? "ok" : "add"} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }} className="inline-flex items-center gap-2">
                {soldOut ? t("pc.soldOut") : added ? <><Check className="h-4 w-4" /> {t("pd.added")}</> : <><ShoppingBag className="h-4 w-4" /> {t("pd.add")}</>}
              </motion.span>
            </AnimatePresence>
          </button>
          <button onClick={() => toggleWish(product.id)} aria-label={liked ? t("pc.removeWish") : t("pd.saveWish")} aria-pressed={liked} className="grid h-[3.2rem] w-[3.2rem] place-items-center rounded-md border border-line transition hover:border-gold">
            <Heart className={`h-5 w-5 ${liked ? "fill-gold text-gold" : ""}`} />
          </button>
        </div>
        {!soldOut && product.stock <= 5 && <p className="mt-3 text-sm text-danger">{t("pd.left", { n: product.stock })}</p>}

        <a href={whatsappLink(whatsapp, askText)} target="_blank" rel="noreferrer" className="btn btn-ghost mt-4 w-full">
          <MessageCircle className="h-4 w-4" /> {t("pd.askWa")}
        </a>

        <div className="mt-10 divide-y divide-line border-y border-line">
          {[
            { id: "details", t: t("pd.details"), c: loc(product, "material", locale) ? `${loc(product, "material", locale)}.` : t("pd.fabricFallback") },
            { id: "care", t: t("pd.care"), c: loc(product, "care", locale) || t("pd.careFallback") },
            { id: "ship", t: t("pd.ship"), c: t(SHOW_PRICES ? "pd.shipText" : "pd.shipTextNoPrice") },
          ].map((a) => (
            <div key={a.id}>
              <button onClick={() => setOpenAcc(openAcc === a.id ? null : a.id)} aria-expanded={openAcc === a.id} className="flex w-full items-center justify-between py-4 text-left font-medium">
                {a.t}
                <ChevronDown className={`h-4 w-4 transition-transform ${openAcc === a.id ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence initial={false}>
                {openAcc === a.id && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <p className="pb-5 text-sm leading-relaxed text-muted">{a.c}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
