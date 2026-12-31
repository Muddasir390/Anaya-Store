"use client";

import { useEffect, useRef } from "react";
import { useT } from "./Locale";

const KEY = "anaya.sampleNotice.v1";

/** Tells shoppers the listed items are samples. Shown once per visit; switched off with SHOW_SAMPLE_NOTICE. */
export default function SampleNotice() {
  const { t } = useT();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === "1";
    } catch {
      /* storage unavailable: show the notice */
    }
    if (!seen && !ref.current?.open) ref.current?.showModal();
  }, []);

  const remember = () => {
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* storage unavailable: it will show again on the next load */
    }
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby="sample-notice-title"
      aria-describedby="sample-notice-text"
      onClose={remember}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      className="m-auto w-[calc(100%-2.5rem)] max-w-md rounded-md border border-line bg-bg text-fg shadow-2xl backdrop:bg-black/55 backdrop:backdrop-blur-sm"
    >
      <div className="p-6 text-center sm:p-8">
        <h2 id="sample-notice-title" className="font-display text-2xl font-semibold">{t("sample.title")}</h2>
        <p id="sample-notice-text" className="mt-3 leading-relaxed text-muted">{t("sample.text")}</p>
        <button type="button" onClick={() => ref.current?.close()} className="btn btn-gold mt-6 w-full">{t("sample.ok")}</button>
      </div>
    </dialog>
  );
}
