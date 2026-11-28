import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { crafts, products } from "@/lib/data";
import { useI18n } from "@/lib/i18n";
import { ProductCard } from "@/components/ProductCard";
import { Heading } from "@/components/Heading";

export const Route = createFileRoute("/shop")({
  validateSearch: (search: Record<string, unknown>): { craft?: string } =>
    typeof search["craft"] === "string" ? { craft: search["craft"] } : {},
  head: () => ({
    meta: [
      { title: "Shop Odisha handicrafts — Karukriti" },
      { name: "description", content: "Browse Pattachitra, silver filigree, Dhokra, Sambalpuri sarees and more, sold by the artisans." },
      { property: "og:title", content: "Shop Odisha handicrafts — Karukriti" },
      { property: "og:description", content: "Authentic handmade art from Odisha." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Shop,
});

function Shop() {
  const { t, lang } = useI18n();
  const { craft } = Route.useSearch();
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("feat");
  let list = products.filter((p) => (!craft || p.craft === craft) && p.name[lang].toLowerCase().includes(q.toLowerCase()));
  if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
  if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
  const chip = (active: boolean) => `rounded-full border-2 border-ink px-4 py-1.5 text-sm font-medium ${active ? "bg-primary text-primary-foreground" : "bg-card hover:bg-secondary"}`;
  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <Heading title={t("shop_title")} sub={t("shop_sub")} />
      <div className="mt-8 flex flex-wrap gap-2">
        <Link to="/shop" search={{}} className={chip(!craft)}>{t("all")}</Link>
        {crafts.map((c) => <Link key={c.id} to="/shop" search={{ craft: c.id }} className={chip(craft === c.id)}>{c.name[lang]}</Link>)}
      </div>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("search")} aria-label={t("search")}
          className="flex-1 rounded-md border-2 border-input bg-card px-4 py-2" />
        <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-md border-2 border-input bg-card px-3 py-2" aria-label="Sort">
          <option value="feat">{t("sort_feat")}</option><option value="low">{t("sort_low")}</option><option value="high">{t("sort_high")}</option>
        </select>
      </div>
      {list.length === 0 ? <p className="mt-16 text-center text-muted-foreground">{t("no_results")}</p> : (
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      )}
    </div>
  );
}
