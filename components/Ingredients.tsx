import Image from "next/image";
import Link from "next/link";

const list = [
  { name: "Seabuckthorn", img: "seabuckthorn", slug: "seabuckthorn-ashwagandha-juice" },
  { name: "Ashwagandha", img: "ashwagandha", slug: "seabuckthorn-ashwagandha-juice" },
  { name: "Shilajit", img: "shilajit", slug: "shilajit-drops" },
  { name: "Amla", img: "amla", slug: "hair-oil" },
  { name: "Hibiscus", img: "hibiscus", slug: "hair-oil" },
  { name: "Coconut", img: "coconut", slug: "hair-oil" },
  { name: "Turmeric", img: "turmeric", slug: "hair-oil" },
  { name: "Rosemary", img: "rosemary", slug: "hair-oil" },
];

const COPIES = 4; // the row repeats, so it can run on without an end

/**
 * What the products are made of. Each one opens the product it goes into. The row moves in
 * plain CSS, starting part-way through its lap, so it is already under way when the page
 * appears. It stops under a finger or the mouse, and can still be swiped by hand.
 */
export default function Ingredients() {
  return (
    <section aria-labelledby="made-with" className="pt-5 max-sm:bg-[#0B0D0C] max-sm:pb-7 max-sm:pt-8 max-sm:text-white lg:pt-14">
      <h2 id="made-with" className="shout wrap text-center font-display text-base leading-tight text-leaf max-sm:text-white max-sm:[--shout:2.25rem] max-sm:[word-spacing:0.14em] sm:text-xl lg:text-[2.375rem]">
        Made with
      </h2>
      <div className="mt-3 max-sm:mt-5 overflow-x-auto overflow-y-hidden pb-1 [scrollbar-width:none] lg:mt-9 [&::-webkit-scrollbar]:hidden">
        <ul className="still flex w-max [animation:drift_32s_linear_-11s_infinite] focus-within:[animation-play-state:paused] hover:[animation-play-state:paused] active:[animation-play-state:paused] lg:!w-full lg:justify-between lg:px-16 lg:[animation:none] xl:mx-auto xl:max-w-[90rem]">
          {Array.from({ length: COPIES }, () => list).flat().map((x, i) => (
            <li key={i} aria-hidden={i >= list.length} className={`shrink-0 pr-6 max-sm:pr-3 sm:pr-7 lg:pr-0 ${i >= list.length ? "lg:hidden" : ""}`}>
              <Link href={`/products/${x.slug}`} tabIndex={i >= list.length ? -1 : undefined} className="group block w-[3.625rem] whitespace-nowrap rounded-xl max-sm:w-[5.25rem] max-sm:rounded-none text-center sm:w-[4.5rem] lg:w-28">
                <span className="relative block aspect-square overflow-hidden rounded-full max-sm:rounded-none">
                  <Image src={`/ingredients/${x.img}.jpg`} alt="" width={128} height={128} loading="eager" fetchPriority="low" className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110" />
                </span>
                <span className="mt-1.5 block text-[0.6875rem] font-medium max-sm:text-xs sm:text-xs lg:mt-3 lg:text-sm">{x.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
