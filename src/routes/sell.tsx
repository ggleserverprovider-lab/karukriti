import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import stone from "@/assets/stone-carving.jpg";
import { artisanEarnings, crafts, formatINR } from "@/lib/data";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/sell")({
  head: () => ({
    meta: [
      { title: "Sell your craft online — Karukriti" },
      { name: "description", content: "Odisha artisans: join free, showcase your work and keep 90% of every sale." },
      { property: "og:title", content: "Sell your craft online — Karukriti" },
      { property: "og:description", content: "Join free and keep 90% of every sale." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Sell,
});

function Sell() {
  const { t, lang } = useI18n();
  const [price, setPrice] = useState(3000);
  const [qty, setQty] = useState(10);
  const [done, setDone] = useState(false);
  const submit = (e: FormEvent) => { e.preventDefault(); setDone(true); };
  const field = "w-full rounded-md border-2 border-input bg-card px-4 py-2";
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <img src={stone} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-ink/75" />
        <div className="mx-auto max-w-7xl px-4 py-24 text-ivory">
          <h1 className="max-w-2xl font-display text-5xl text-gold">{t("sell_title")}</h1>
          <p className="mt-4 max-w-xl text-lg">{t("sell_sub")}</p>
        </div>
      </section>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-2">
        <form onSubmit={submit} className="rounded-lg border-2 border-ink bg-card p-8 shadow-[8px_8px_0_var(--primary)]">
          {done ? <p className="text-lg">{t("f_done")}</p> : (
            <div className="flex flex-col gap-4">
              <label className="flex flex-col gap-1 text-sm font-medium">{t("f_name")}<input required className={field} /></label>
              <label className="flex flex-col gap-1 text-sm font-medium">{t("f_phone")}<input required type="tel" pattern="[0-9]{10}" className={field} /></label>
              <label className="flex flex-col gap-1 text-sm font-medium">{t("f_village")}<input required className={field} /></label>
              <label className="flex flex-col gap-1 text-sm font-medium">{t("f_craft")}
                <select className={field}>{crafts.map((c) => <option key={c.id}>{c.name[lang]}</option>)}</select>
              </label>
              <button className="mt-2 rounded-md bg-primary py-3 font-bold text-primary-foreground hover:bg-primary/90">{t("f_submit")}</button>
            </div>
          )}
        </form>
        <div className="rounded-lg bg-ink p-8 text-ivory">
          <h2 className="font-display text-3xl text-gold">{t("calc_title")}</h2>
          <label className="mt-6 block text-sm">{t("calc_price")}: <b>{formatINR(price)}</b>
            <input type="range" min={200} max={20000} step={100} value={price} onChange={(e) => setPrice(Number(e.target.value))} className="mt-2 w-full accent-gold" />
          </label>
          <label className="mt-6 block text-sm">{t("calc_qty")}: <b>{qty}</b>
            <input type="range" min={1} max={100} value={qty} onChange={(e) => setQty(Number(e.target.value))} className="mt-2 w-full accent-gold" />
          </label>
          <p className="mt-8 text-sm text-ivory/75">{t("calc_month")}</p>
          <p className="font-display text-5xl text-gold">{formatINR(artisanEarnings(price, qty))}</p>
          <p className="mt-4 text-sm text-ivory/60">{t("calc_note")}</p>
        </div>
      </div>
    </>
  );
}
