import Film from "@/components/Film";
import Hero from "@/components/Hero";
import HeroFilm from "@/components/HeroFilm";
import HowToUse from "@/components/HowToUse";
import Ingredients from "@/components/Ingredients";
import JsonLd from "@/components/JsonLd";
import Range from "@/components/Range";
import Reviews from "@/components/Reviews";
import Team from "@/components/Team";
import { organization, pageMeta, website } from "@/lib/seo";
import { shop } from "@/lib/shop";

export const metadata = pageMeta({
  title: "DÉ VEDA (De Veda Life): Ayurvedic Juice, Shilajit & Hair Oil",
  description: shop.description,
  path: "/",
});

export default function Home() {
  return (
    <>
      <JsonLd data={[organization(), website()]} />
      {/* the phone hero's first picture, asked for early: it is the largest thing on the first screen */}
      <link rel="preload" as="image" href="/video/hero-phone-16.webp" media="(max-width: 639.98px)" fetchPriority="high" />
      {/* the one heading for both heroes, whose big line is a slogan */}
      <h1 className="sr-only">DÉ VEDA: Ayurvedic juice, shilajit and hair oil</h1>
      {/* phones open on the film, wider screens on the slideshow (components/HeroWide.tsx is ready for a wide film) */}
      <HeroFilm />
      <div className="hidden sm:block">
        <Hero />
      </div>
      <Ingredients />
      <Range />
      <Film />
      <HowToUse />
      <Reviews />
      <Team />
    </>
  );
}
