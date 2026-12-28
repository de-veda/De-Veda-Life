import { getImageProps } from "next/image";
import type { CSSProperties } from "react";
import { LAPTOP, PHOTO, worlds } from "@/lib/worlds";

/**
 * A product in its own studio set, standing to the right so the left is free for the words.
 * Phones get the 3:2 photo, wider screens the 3:1 one, edge to edge.
 */
export default function WorldScene({ slug }: { slug: string }) {
  const w = worlds[slug];
  const common = { alt: "", loading: "eager" as const };
  const phone = getImageProps({ ...common, src: `/hero/${slug}.jpg`, width: PHOTO.w, height: PHOTO.h, sizes: "115vw" }).props;
  const laptop = getImageProps({ ...common, src: `/hero/${slug}-laptop.jpg`, width: LAPTOP.w, height: LAPTOP.h, sizes: "100vw" }).props;

  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden" style={{ "--deep": w.deep, "--shift": `${(-w.productX / PHOTO.w) * 100}%`, backgroundColor: `rgb(${w.deep})` } as CSSProperties}>
      <div className="absolute inset-y-0 left-[73.5%] aspect-[3/2] h-full translate-x-[var(--shift)] sm:inset-0 sm:aspect-auto sm:translate-x-0">
        <picture>
          {/* phones show the film instead, so they download nothing here */}
          <source media="(max-width: 639.98px)" srcSet="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" />
          <source media="(min-width: 640px)" srcSet={laptop.srcSet} sizes={laptop.sizes} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img {...phone} style={undefined} alt="" className="absolute inset-0 h-full w-full max-w-none sm:object-cover sm:object-[85%_50%]" />
        </picture>
      </div>
      <div className="shade absolute inset-0" />
    </div>
  );
}
