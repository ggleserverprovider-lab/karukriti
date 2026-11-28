import { HeartHandshake, Landmark } from "lucide-react";
import leaderPortrait1 from "@/assets/leader-portrait-1.jpeg.asset.json";
import leaderPortrait2 from "@/assets/leader-portrait-2.png.asset.json";
import leaderSwayum from "@/assets/leader-swayum.png.asset.json";
import leaderSubhankar from "@/assets/leader-subhankar.png.asset.json";
import { useI18n, type TKey } from "@/lib/i18n";

const leaders: { name: TKey; role: TKey; image?: string }[] = [
  { name: "leader_bishnu", role: "role_chairman", image: leaderPortrait1.url },
  { name: "leader_swayum", role: "role_ceo", image: leaderSwayum.url },
  { name: "leader_kavita", role: "role_cfo", image: leaderPortrait2.url },
  { name: "leader_subhankar", role: "role_coo", image: leaderSubhankar.url },
];

export function AboutUs({ page = false }: { page?: boolean }) {
  const { t } = useI18n();
  const Title = page ? "h1" : "h2";

  return (
    <section aria-labelledby="about-heading" className="bg-secondary/45">
      <div className="patta-border" />
      <div className="mx-auto max-w-7xl px-4 py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-primary">{t("about_kicker")}</p>
            <Title id="about-heading" className="mt-3 font-display text-4xl text-ink md:text-5xl">{t("about_title")}</Title>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{t("about_sub")}</p>
            <h3 className="mt-8 font-display text-2xl text-primary">{t("about_story_title")}</h3>
            <p className="mt-3 max-w-2xl leading-7">{t("about_body")}</p>
          </div>
          <div className="rounded-lg border-2 border-gold bg-ink p-8 text-ivory shadow-xl">
            {page ? <Landmark className="h-11 w-11 text-gold" /> : <HeartHandshake className="h-11 w-11 text-gold" />}
            <h3 className="mt-5 font-display text-2xl text-gold">{t("about_mission_title")}</h3>
            <p className="mt-3 leading-7 text-ivory/80">{t("about_mission_body")}</p>
          </div>
        </div>

        <div className="mt-16 text-center">
          <h3 className="font-display text-3xl text-ink md:text-4xl">{t("leadership_title")}</h3>
          <p className="mt-2 text-muted-foreground">{t("leadership_sub")}</p>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {leaders.map((leader) => (
            <article key={leader.name} className="group overflow-hidden rounded-lg border-2 border-ink bg-card text-center shadow-sm">
              <div className="aspect-[4/5] overflow-hidden bg-secondary">
                {leader.image ? (
                  <img src={leader.image} alt={t(leader.name)} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105" />
                ) : (
                  <div className="h-full w-full bg-secondary" aria-hidden="true" />
                )}
              </div>
              <div className="border-t-4 border-gold p-5">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">{t(leader.role)}</p>
                <h4 className="mt-2 font-display text-xl leading-6">{t(leader.name)}</h4>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
