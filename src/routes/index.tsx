import { createFileRoute, Link } from "@tanstack/react-router";
import { Store, BookOpen, Languages, IndianRupee } from "lucide-react";
import hero from "@/assets/hero-konark.jpg";
import { crafts, products, artisans } from "@/lib/data";
import { useI18n } from "@/lib/i18n";
import { Heading } from "@/components/Heading";
import { ProductCard } from "@/components/ProductCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Karukriti — Handmade heritage of Odisha" },
      { name: "description", content: "Pattachitra, Tarakasi, Dhokra, Sambalpuri and more — bought directly from Odisha's artisans." },
      { property: "og:title", content: "Karukriti — Handmade heritage of Odisha" },
      { property: "og:description", content: "Buy directly from Odisha's master artisans." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { t, lang } = useI18n();
  const how = [
    { i: Store, t: t("how1_t"), d: t("how1_d") },
    { i: BookOpen, t: t("how2_t"), d: t("how2_d") },
    { i: Languages, t: t("how3_t"), d: t("how3_d") },
    { i: IndianRupee, t: t("how4_t"), d: t("how4_d") },
  ];
  return (
    <>
      <section className="relative isolate min-h-[80vh] overflow-hidden">
        <img src={hero} alt="Konark Sun Temple wheel" fetchPriority="high" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink via-ink/75 to-transparent" />
        <div className="mx-auto flex min-h-[80vh] max-w-7xl flex-col justify-center px-4 py-20 text-ivory">
          <p className="text-sm uppercase tracking-[0.3em] text-gold">{t("hero_kicker")}</p>
          <h1 className="mt-4 max-w-2xl font-display text-5xl leading-tight md:text-7xl">{t("hero_title")}</h1>
          <p className="mt-6 max-w-xl text-lg text-ivory/85">{t("hero_sub")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/shop" className="rounded-md bg-gold px-6 py-3 font-bold text-ink hover:bg-gold/90">{t("hero_cta")}</Link>
            <Link to="/sell" className="rounded-md border-2 border-ivory px-6 py-3 font-bold hover:bg-ivory hover:text-ink">{t("hero_cta2")}</Link>
          </div>
        </div>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 text-center md:grid-cols-4">
          {[["1,200+", t("stat_artisans")], ["14", t("stat_crafts")], ["86", t("stat_villages")], ["90%", t("stat_share")]].map(([n, l]) => (
            <div key={l}><p className="font-display text-4xl text-gold">{n}</p><p className="text-sm">{l}</p></div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20">
        <Heading title={t("crafts_title")} sub={t("crafts_sub")} />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {crafts.map((c) => (
            <Link key={c.id} to="/shop" search={{ craft: c.id }} className="group relative aspect-[4/3] overflow-hidden rounded-lg border-2 border-ink">
              <img src={c.image} alt={c.name[lang]} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/20 to-transparent" />
              <div className="absolute bottom-0 p-5 text-ivory">
                <p className="font-display text-2xl text-gold">{c.name[lang]}</p>
                <p className="text-sm">{c.place[lang]}</p>
                <p className="mt-2 line-clamp-2 text-sm text-ivory/80">{c.about[lang]}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="flex items-end justify-between gap-4">
          <Heading title={t("featured_title")} />
          <Link to="/shop" className="shrink-0 font-bold text-primary hover:underline">{t("view_all")} →</Link>
        </div>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {products.filter((p) => p.featured).map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      </section>

      <section className="mt-16 bg-ink py-20 text-ivory">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-center font-display text-4xl text-gold">{t("how_title")}</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-4">
            {how.map(({ i: Icon, t: ti, d }) => (
              <div key={ti} className="rounded-lg border border-gold/40 p-6 text-center">
                <Icon className="mx-auto h-10 w-10 text-gold" />
                <p className="mt-4 font-display text-xl">{ti}</p>
                <p className="mt-2 text-sm text-ivory/75">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20">
        <Heading title={t("artisans_title")} sub={t("artisans_sub")} />
        <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
          {artisans.map((a) => (
            <Link key={a.id} to="/artisans" className="text-center">
              <div className="mx-auto grid h-24 w-24 place-items-center rounded-full border-4 border-gold bg-primary font-display text-3xl text-gold">{a.name[lang].charAt(0)}</div>
              <p className="mt-3 font-bold">{a.name[lang]}</p>
              <p className="text-sm text-muted-foreground">{a.village[lang]}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

