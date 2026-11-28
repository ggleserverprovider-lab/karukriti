import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { artisanById, formatINR, type Product } from "@/lib/data";
import { useI18n } from "@/lib/i18n";
import { useCart } from "@/lib/cart";

export function ProductCard({ p }: { p: Product }) {
  const { t, lang } = useI18n();
  const { add } = useCart();
  const a = artisanById(p.artisan);
  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border-2 border-ink bg-card shadow-[6px_6px_0_var(--primary)] transition-transform hover:-translate-y-1">
      <Link to="/product/$id" params={{ id: p.id }} className="block aspect-square overflow-hidden">
        <img src={p.image} alt={p.name[lang]} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
      </Link>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <Link to="/product/$id" params={{ id: p.id }} className="font-display text-lg leading-tight hover:text-primary">{p.name[lang]}</Link>
        {a && <p className="text-sm text-muted-foreground">{t("by")} {a.name[lang]} · {a.village[lang]}</p>}
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="text-lg font-bold text-primary">{formatINR(p.price)}</span>
          <button onClick={() => { add(p.id); toast.success(t("added")); }}
            className="rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground hover:bg-primary/90">{t("add_cart")}</button>
        </div>
      </div>
    </article>
  );
}
