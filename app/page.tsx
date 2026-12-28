import Film from "@/components/Film";
import Hero from "@/components/Hero";
import HeroFilm from "@/components/HeroFilm";
import HowToUse from "@/components/HowToUse";
import Ingredients from "@/components/Ingredients";
import Range from "@/components/Range";
import Reviews from "@/components/Reviews";

export default function Home() {
  return (
    <>
      {/* phones open on the film, wider screens on the slideshow */}
      <HeroFilm />
      <div className="hidden sm:block">
        <Hero />
      </div>
      <Ingredients />
      <Range />
      <Film />
      <HowToUse />
      <Reviews />
    </>
  );
}
