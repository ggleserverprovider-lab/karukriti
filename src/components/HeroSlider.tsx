import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import hero from "@/assets/hero-konark.jpg";
import { heroSlides } from "@/lib/data";
import { useI18n } from "@/lib/i18n";

export function HeroSlider() {
  const { t, lang } = useI18n();
  const total = heroSlides.length + 1; // slide 0 is the welcome banner
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % total), 5000);
    return () => clearInterval(id);
  }, [playing, total]);
  const go = (i: number) => { setPlaying(false); setIndex((i + total) % total); };

  const images = [{ id: "welcome", image: hero }, ...heroSlides];
  const slide = index > 0 ? heroSlides[index - 1] : undefined;

  return (
    <section aria-roledescription="carousel" aria-label="Highlights" className="relative isolate min-h-[80vh] overflow-hidden bg-ink">
      {images.map((s, i) => (
        <img key={s.id} src={s.image} alt="" aria-hidden={i !== index} fetchPriority={i === 0 ? "high" : "auto"}
          className={`absolute inset-0 -z-10 h-full w-full object-cover transition-opacity duration-1000 ${i === index ? "opacity-100" : "opacity-0"}`} />
      ))}
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink via-ink/75 to-transparent" />
      <div key={index} className="mx-auto flex min-h-[80vh] max-w-7xl flex-col justify-center px-4 py-20 text-ivory animate-in fade-in slide-in-from-bottom-4 duration-700">
        {slide ? (
          <>
            <span className="w-fit rounded-full bg-gold px-4 py-1 text-xs font-bold uppercase tracking-widest text-ink">{slide.tag[lang]}</span>
            <h1 className="mt-4 max-w-2xl font-display text-5xl leading-tight md:text-7xl">{slide.title[lang]}</h1>
            <p className="mt-6 max-w-xl text-lg text-ivory/85">{slide.sub[lang]}</p>
            <div className="mt-8"><Link to={slide.to} className="rounded-md bg-gold px-6 py-3 font-bold text-ink hover:bg-gold/90">{t("hero_cta")}</Link></div>
          </>
        ) : (
          <>
            <p className="text-sm uppercase tracking-[0.3em] text-gold">{t("hero_kicker")}</p>
            <h1 className="mt-4 max-w-2xl font-display text-5xl leading-tight md:text-7xl">{t("hero_title")}</h1>
            <p className="mt-6 max-w-xl text-lg text-ivory/85">{t("hero_sub")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/shop" className="rounded-md bg-gold px-6 py-3 font-bold text-ink hover:bg-gold/90">{t("hero_cta")}</Link>
              <Link to="/sell" className="rounded-md border-2 border-ivory px-6 py-3 font-bold hover:bg-ivory hover:text-ink">{t("hero_cta2")}</Link>
            </div>
          </>
        )}
      </div>
      <div className="absolute inset-x-0 bottom-6 mx-auto flex max-w-7xl items-center gap-3 px-4">
        <button type="button" onClick={() => go(index - 1)} aria-label="Previous slide" className="rounded-full border border-ivory/60 p-2 text-ivory hover:bg-ivory/15"><ChevronLeft className="h-5 w-5" /></button>
        <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause slides" : "Play slides"} className="rounded-full border border-ivory/60 p-2 text-ivory hover:bg-ivory/15">
          {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
        </button>
        <button type="button" onClick={() => go(index + 1)} aria-label="Next slide" className="rounded-full border border-ivory/60 p-2 text-ivory hover:bg-ivory/15"><ChevronRight className="h-5 w-5" /></button>
        <div className="ml-2 flex gap-2">
          {images.map((s, i) => (
            <button key={s.id} type="button" onClick={() => go(i)} aria-label={`Slide ${i + 1}`}
              className={`h-2.5 rounded-full transition-all ${i === index ? "w-8 bg-gold" : "w-2.5 bg-ivory/50"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
