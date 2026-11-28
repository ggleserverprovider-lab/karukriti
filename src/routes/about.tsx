import { createFileRoute } from "@tanstack/react-router";
import { AboutUs } from "@/components/AboutUs";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About us and our leadership — Karukriti" },
      { name: "description", content: "Meet the leadership team behind Karukriti and our mission to grow digital opportunities for Odisha's artisans." },
      { property: "og:title", content: "About us and our leadership — Karukriti" },
      { property: "og:description", content: "Discover Karukriti's mission and meet the team connecting Odisha's artisans with wider markets." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return <AboutUs page />;
}
