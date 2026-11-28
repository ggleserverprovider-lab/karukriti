import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { toast } from "sonner";
import { Clock, MapPin, Award } from "lucide-react";
import { artisanById, craftById, formatINR, products } from "@/lib/data";
import { useI18n } from "@/lib/i18n";
import { useCart } from "@/lib/cart";
import { ProductCard } from "@/components/ProductCard";

export const Route = createFileRoute("/product/$id")({
  loader: ({ params }) => {
    const p = products.find((x) => x.id === params.id);
    if (!p) throw notFound();
    return { id: p.id, name: p.name.en, story: p.story.en };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.name} — Karukriti` },
          { name: "description", content: loaderData.story },
          { property: "og:title", content: `${loaderData.name} — Karukriti` },
          { property: "og:description", content: loaderData.story },
          { property: "og:type", content: "product" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "Product — Karukriti" }, { name: "robots", content: "noindex" }],
  }),
  errorComponent: () => <p className="p-20 text-center">Something went wrong.</p>,
  notFoundComponent: () => <p className="p-20 text-center">Product not found. <Link to="/shop" className="text-primary underline">Shop</Link></p>,
  component: ProductPage,
});

function ProductPage() {
  const { id } = Route.useLoaderData();
  const { t, lang } = useI18n();
  const { add } = useCart();
  const p = products.find((x) => x.id === id)!;
  const a = artisanById(p.artisan);
  const c = craftById(p.craft);
  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <Link to="/shop" className="text-sm text-primary hover:underline">← {t("minutes_back")}</Link>
      <div className="mt-6 grid gap-12 md:grid-cols-2">
        <img src={p.image} alt={p.name[lang]} className="aspect-square w-full rounded-lg border-4 border-ink object-cover shadow-[10px_10px_0_var(--gold)]" />
        <div>
          {c && <p className="text-sm uppercase tracking-widest text-primary">{c.name[lang]} · {c.place[lang]}</p>}
          <h1 className="mt-2 font-display text-4xl md:text-5xl">{p.name[lang]}</h1>
          <p className="mt-4 text-3xl font-bold text-primary">{formatINR(p.price)}</p>
          <p className="mt-6 text-lg">{p.story[lang]}</p>
          <p className="mt-4 flex items-center gap-2 text-muted-foreground"><Clock className="h-4 w-4" /> {p.days} {t("days_make")}</p>
          <button onClick={() => { add(p.id); toast.success(t("added")); }}
            className="mt-8 w-full rounded-md bg-primary py-4 text-lg font-bold text-primary-foreground hover:bg-primary/90 sm:w-auto sm:px-12">{t("add_cart")}</button>
          {a && (
            <div className="mt-10 rounded-lg border-2 border-gold bg-card p-6">
              <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground">{t("maker")}</p>
              <div className="mt-3 flex items-center gap-4">
                <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-primary font-display text-2xl text-gold">{a.name[lang].charAt(0)}</div>
                <div className="min-w-0">
                  <p className="font-display text-xl">{a.name[lang]}</p>
                  <p className="flex items-center gap-1 text-sm text-muted-foreground"><MapPin className="h-3 w-3" /> {a.village[lang]} · {a.years}+ yrs</p>
                  {a.award && <p className="flex items-center gap-1 text-sm text-primary"><Award className="h-3 w-3" /> {a.award}</p>}
                </div>
              </div>
            </div>
          )}
          {c && <div className="mt-6"><p className="font-display text-xl">{t("craft_story")}</p><p className="mt-2 text-muted-foreground">{c.about[lang]}</p></div>}
        </div>
      </div>
      <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {products.filter((x) => x.id !== p.id).slice(0, 4).map((x) => <ProductCard key={x.id} p={x} />)}
      </div>
    </div>
  );
}
