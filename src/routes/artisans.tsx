import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, MapPin } from "lucide-react";
import { artisans, craftById, products } from "@/lib/data";
import { useI18n } from "@/lib/i18n";
import { Heading } from "@/components/Heading";

export const Route = createFileRoute("/artisans")({
  head: () => ({
    meta: [
      { title: "Meet Odisha's artisans — Karukriti" },
      { name: "description", content: "The master craftspeople of Raghurajpur, Cuttack, Pipili and beyond." },
      { property: "og:title", content: "Meet Odisha's artisans — Karukriti" },
      { property: "og:description", content: "The families keeping Odisha's crafts alive." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Artisans,
});

function Artisans() {
  const { t, lang } = useI18n();
  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <Heading title={t("artisans_title")} sub={t("artisans_sub")} />
      <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {artisans.map((a) => {
          const c = craftById(a.craft);
          const work = products.filter((p) => p.artisan === a.id);
          return (
            <article key={a.id} className="overflow-hidden rounded-lg border-2 border-ink bg-card">
              {c && <img src={c.image} alt={c.name[lang]} loading="lazy" className="h-44 w-full object-cover" />}
              <div className="p-6">
                <p className="font-display text-2xl">{a.name[lang]}</p>
                <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground"><MapPin className="h-3 w-3" />{a.village[lang]} · {c?.name[lang]} · {a.years}+ yrs</p>
                {a.award && <p className="mt-1 flex items-center gap-1 text-sm text-primary"><Award className="h-3 w-3" />{a.award}</p>}
                <div className="mt-4 flex flex-wrap gap-2">
                  {work.map((p) => <Link key={p.id} to="/product/$id" params={{ id: p.id }} className="rounded-full bg-secondary px-3 py-1 text-xs hover:bg-gold">{p.name[lang]}</Link>)}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
