import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { artisans, craftById } from "@/lib/data";
import { useI18n } from "@/lib/i18n";

export function ArtisanCarousel() {
  const { t, lang } = useI18n();
  const trackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useRef(false);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => {
      reducedMotion.current = media.matches;
      setPlaying(!media.matches);
    };
    updatePreference();
    media.addEventListener("change", updatePreference);
    return () => media.removeEventListener("change", updatePreference);
  }, []);

  const go = useCallback((requested: number, manual = false) => {
    const track = trackRef.current;
    const card = track?.children.item((requested + artisans.length) % artisans.length) as HTMLElement | null;
    if (!track || !card) return;
    track.scrollTo({
      left: card.offsetLeft - track.offsetLeft,
      behavior: reducedMotion.current ? "auto" : "smooth",
    });
    setActive((requested + artisans.length) % artisans.length);
    if (manual) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing || hovered) return;
    const id = window.setInterval(() => go(active + 1), 4000);
    return () => window.clearInterval(id);
  }, [active, go, hovered, playing]);

  const updateActive = () => {
    const track = trackRef.current;
    if (!track) return;
    let nearest = 0;
    let distance = Number.POSITIVE_INFINITY;
    Array.from(track.children).forEach((child, index) => {
      const card = child as HTMLElement;
      const nextDistance = Math.abs(card.offsetLeft - track.offsetLeft - track.scrollLeft);
      if (nextDistance < distance) {
        distance = nextDistance;
        nearest = index;
      }
    });
    setActive(nearest);
  };

  return (
    <div
      className="mt-10"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setHovered(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHovered(false);
      }}
      onTouchStart={() => setPlaying(false)}
    >
      <div
        ref={trackRef}
        onScroll={updateActive}
        tabIndex={0}
        aria-label={t("artisans_title")}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {artisans.map((artisan) => {
          const craft = craftById(artisan.craft);
          return (
            <Link
              key={artisan.id}
              to="/artisans"
              className="group min-w-[78%] snap-start overflow-hidden rounded-lg border-2 border-ink bg-card text-center shadow-sm transition-transform hover:-translate-y-1 sm:min-w-[45%] lg:min-w-[23.5%]"
            >
              {craft && (
                <div className="relative h-28 overflow-hidden">
                  <img src={craft.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-ink/25" />
                </div>
              )}
              <div className="-mt-10 grid h-20 w-20 place-items-center rounded-full border-4 border-gold bg-primary font-display text-3xl text-gold relative mx-auto">
                {artisan.name[lang].charAt(0)}
              </div>
              <div className="px-4 pb-6 pt-3">
                <p className="font-display text-xl">{artisan.name[lang]}</p>
                <p className="mt-1 text-sm text-muted-foreground">{artisan.village[lang]}</p>
                {craft && <p className="mt-2 text-sm font-bold text-primary">{craft.name[lang]}</p>}
              </div>
            </Link>
          );
        })}
      </div>
      <div className="mt-5 flex items-center justify-center gap-3">
        <button type="button" onClick={() => go(active - 1, true)} aria-label={t("previous_maker")} className="rounded-full border border-ink p-2 hover:bg-secondary">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button type="button" onClick={() => setPlaying((value) => !value)} aria-label={playing ? t("pause_makers") : t("play_makers")} className="rounded-full border border-ink p-2 hover:bg-secondary">
          {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
        </button>
        <button type="button" onClick={() => go(active + 1, true)} aria-label={t("next_maker")} className="rounded-full border border-ink p-2 hover:bg-secondary">
          <ChevronRight className="h-5 w-5" />
        </button>
        <div className="ml-2 flex gap-2">
          {artisans.map((artisan, index) => (
            <button
              key={artisan.id}
              type="button"
              onClick={() => go(index, true)}
              aria-label={`${t("go_to_maker")} ${index + 1}`}
              aria-current={index === active ? "true" : undefined}
              className={`h-2.5 rounded-full transition-all ${index === active ? "w-8 bg-primary" : "w-2.5 bg-border"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
