import { Link } from "@tanstack/react-router";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useState } from "react";
import { BRAND, LANGS, useI18n } from "@/lib/i18n";
import { useCart } from "@/lib/cart";

export function SiteHeader() {
  const { t, lang, setLang } = useI18n();
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const links = [
    { to: "/", label: t("nav_home") },
    { to: "/shop", label: t("nav_shop") },
    { to: "/artisans", label: t("nav_artisans") },
    { to: "/about", label: t("nav_about") },
    { to: "/sell", label: t("nav_sell") },
  ] as const;
  return (
    <header className="sticky top-0 z-40 bg-ink text-ivory">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <Link to="/" className="flex min-w-0 items-center gap-2">
          <img src="/favicon.svg" alt="" className="h-9 w-9 shrink-0" />
          <span className="truncate font-display text-2xl text-gold">{BRAND[lang]}</span>
        </Link>
        <nav className="hidden items-center gap-6 lg:flex">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="text-sm hover:text-gold" activeProps={{ className: "text-gold" }} activeOptions={{ exact: true }}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <label className="sr-only" htmlFor="lang">{t("lang")}</label>
          <select id="lang" value={lang} onChange={(e) => setLang(e.target.value as typeof lang)}
            className="rounded-md border border-gold/50 bg-ink px-2 py-1 text-sm text-ivory">
            {LANGS.map((l) => <option key={l.code} value={l.code}>{l.label}</option>)}
          </select>
          <Link to="/cart" aria-label={t("nav_cart")} className="relative rounded-full p-2 hover:bg-ivory/10">
            <ShoppingBag className="h-5 w-5" />
            {count > 0 && <span className="absolute -right-0.5 -top-0.5 grid h-5 w-5 place-items-center rounded-full bg-gold text-xs font-bold text-ink">{count}</span>}
          </Link>
          <button className="p-2 lg:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && (
        <nav className="flex flex-col gap-3 px-4 pb-4 lg:hidden">
          {links.map((l) => <Link key={l.to} to={l.to} onClick={() => setOpen(false)}>{l.label}</Link>)}
        </nav>
      )}
      <div className="patta-border" />
    </header>
  );
}

export function SiteFooter() {
  const { t, lang } = useI18n();
  return (
    <footer className="mt-24 bg-ink text-ivory">
      <div className="patta-border" />
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-12 md:grid-cols-3">
        <div>
          <p className="font-display text-3xl text-gold">{BRAND[lang]}</p>
          <p className="mt-2 text-sm text-ivory/70">{t("footer_tag")}</p>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <Link to="/shop" className="hover:text-gold">{t("nav_shop")}</Link>
          <Link to="/artisans" className="hover:text-gold">{t("nav_artisans")}</Link>
          <Link to="/about" className="hover:text-gold">{t("nav_about")}</Link>
          <Link to="/sell" className="hover:text-gold">{t("nav_sell")}</Link>
        </div>
        <p className="font-display text-lg italic text-ivory/80">{t("quote")}</p>
      </div>
      <p className="pb-6 text-center text-xs text-ivory/50">© 2026 {BRAND[lang]} · {t("footer_made")}</p>
    </footer>
  );
}
