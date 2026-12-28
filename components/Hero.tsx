"use client";

import Link from "next/link";
import { motion, useInView, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import HeroVideo from "./HeroVideo";
import Magnetic from "./Magnetic";
import CountUp from "./CountUp";
import { useT } from "./Locale";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { t, rtl } = useT();
  const inView = useInView(ref, { amount: 0.25 });

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yText = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const yMark = useTransform(scrollYProgress, [0, 1], [0, 160]);

  // cursor glow
  const gx = useSpring(useMotionValue(200), { stiffness: 60, damping: 18 });
  const gy = useSpring(useMotionValue(200), { stiffness: 60, damping: 18 });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        gx.set(e.clientX - r.left);
        gy.set(e.clientY - r.top);
      }}
    >
      <motion.div aria-hidden style={{ x: gx, y: gy, willChange: "transform" }} className="pointer-events-none absolute left-0 top-0 hidden h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--gold)_22%,transparent),transparent_65%)] md:block" />
      <div className="pointer-events-none absolute -left-40 top-0 h-[34rem] w-[34rem] rounded-full bg-gold/15 blur-3xl" />
      {/* giant calligraphy watermark — slow parallax */}
      <motion.div aria-hidden style={{ y: yMark }} className="pointer-events-none absolute inset-x-0 top-6 select-none text-center font-arabic text-[16rem] leading-none text-gold opacity-[0.07] md:text-[30rem]">
        عنایہ
      </motion.div>
      {/* gold dust */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden style={{ display: inView ? undefined : "none" }}>
        {Array.from({ length: 12 }, (_, k) => (
          <span key={k} className="dust" style={{ left: `${(k * 37 + 11) % 100}%`, bottom: `${(k * 23) % 40}%`, width: 2 + (k % 3), height: 2 + (k % 3), animationDuration: `${6 + (k % 5) * 1.6}s`, animationDelay: `${(k % 7) * 0.9}s` }} />
        ))}
      </div>

      <div className="container-x relative grid items-center gap-8 py-12 md:grid-cols-[1.05fr_1fr] md:py-20">
        <motion.div style={{ y: yText }}>
          <p className="eyebrow flex items-center gap-3">
            <span className="block h-px w-10 bg-gold" /> {t("hero.eyebrow")}
          </p>
          <h1 className={`mt-5 font-display font-medium leading-[0.94] tracking-tight ${rtl ? "text-[clamp(2.6rem,6.4vw,4.8rem)]" : "text-[clamp(3.4rem,9vw,7.2rem)]"}`}>
            <span className="block pb-2">{t("hero.l1")}</span>
            <span className="block pb-2 italic text-gold">{t("hero.l2")}</span>
            <span className="block pb-2">{t("hero.l3")}</span>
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
            <div><dt dir="ltr" className="font-display text-3xl font-semibold"><CountUp to={500} suffix="+" /></dt><dd className="text-xs text-muted">{t("hero.clients")}</dd></div>
            <div><dt className="font-display text-3xl font-semibold"><CountUp to={100} suffix="%" /></dt><dd className="text-xs text-muted">{t("hero.fabric")}</dd></div>
            <div><dt className="font-display text-3xl font-semibold">{t("hero.cod")}</dt><dd className="text-xs text-muted">{t("hero.codText")}</dd></div>
          </dl>
        </motion.div>

        <div className="relative">
          <HeroVideo src="/video/hero-abayas.mp4" poster="/demo/lookbook-desert.jpg" href="/shop" caption={t("hero.caption")} />
          <div className="floaty pointer-events-none absolute -top-4 end-0 z-20 grid h-28 w-28 place-items-center rounded-full bg-bg/70 backdrop-blur md:h-32 md:w-32">
            <svg viewBox="0 0 120 120" className="spin-slow absolute inset-0 h-full w-full" aria-hidden>
              <defs><path id="ring" d="M60,60 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0" /></defs>
              <circle cx="60" cy="60" r="58" fill="none" stroke="var(--gold)" strokeOpacity="0.55" />
              <text fill="var(--fg)" fontSize="9.6" fontWeight="700" letterSpacing="3.2" style={{ textTransform: "uppercase" }}>
                <textPath href="#ring">{"Handcrafted ✦ Modest ✦ Modern ✦ "}</textPath>
              </text>
            </svg>
            <div className="font-arabic text-3xl leading-none text-gold md:text-4xl">عباية</div>
          </div>
        </div>
      </div>
    </section>
  );
}
