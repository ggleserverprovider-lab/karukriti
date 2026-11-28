import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { artisanEarnings, formatINR, products } from "@/lib/data";
import { useI18n } from "@/lib/i18n";
import { useCart } from "@/lib/cart";
import { Heading } from "@/components/Heading";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your cart — Karukriti" },
      { name: "description", content: "Review your handmade treasures from Odisha." },
      { property: "og:title", content: "Your cart — Karukriti" },
      { property: "og:description", content: "Review your order." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Cart,
});

function Cart() {
  const { t, lang } = useI18n();
  const { items, setQty, clear } = useCart();
  const [done, setDone] = useState(false);
  const rows = Object.entries(items).flatMap(([id, q]) => {
    const p = products.find((x) => x.id === id);
    return p ? [{ p, q }] : [];
  });
  const total = rows.reduce((s, r) => s + r.p.price * r.q, 0);
  const toArtisans = rows.reduce((s, r) => s + artisanEarnings(r.p.price, r.q), 0);
  return (
    <div className="mx-auto max-w-4xl px-4 py-14">
      <Heading title={t("cart_title")} />
      {done ? <p className="mt-10 rounded-lg border-2 border-gold bg-card p-8 text-center text-lg">{t("order_done")}</p>
      : rows.length === 0 ? (
        <p className="mt-10 text-muted-foreground">{t("cart_empty")} <Link to="/shop" className="text-primary underline">{t("nav_shop")}</Link></p>
      ) : (
        <>
          <ul className="mt-10 divide-y divide-border">
            {rows.map(({ p, q }) => (
              <li key={p.id} className="grid grid-cols-[64px_minmax(0,1fr)_auto] items-center gap-4 py-4">
                <img src={p.image} alt="" className="h-16 w-16 rounded object-cover" />
                <div className="min-w-0">
                  <p className="truncate font-bold">{p.name[lang]}</p>
                  <p className="text-sm text-muted-foreground">{formatINR(p.price)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <label className="sr-only" htmlFor={`q-${p.id}`}>{t("qty")}</label>
                  <input id={`q-${p.id}`} type="number" min={0} value={q} onChange={(e) => setQty(p.id, Number(e.target.value))} className="w-16 rounded border-2 border-input bg-card px-2 py-1" />
                  <button onClick={() => setQty(p.id, 0)} className="text-sm text-primary hover:underline">{t("remove")}</button>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-6 rounded-lg bg-ink p-6 text-ivory">
            <div className="flex justify-between text-xl"><span>{t("total")}</span><span className="font-bold text-gold">{formatINR(total)}</span></div>
            <div className="mt-1 flex justify-between text-sm text-ivory/75"><span>{t("artisan_share")}</span><span>{formatINR(toArtisans)}</span></div>
            <button onClick={() => { clear(); setDone(true); }} className="mt-6 w-full rounded-md bg-gold py-3 font-bold text-ink hover:bg-gold/90">{t("checkout")}</button>
          </div>
        </>
      )}
    </div>
  );
}
