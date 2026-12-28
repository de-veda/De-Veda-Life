import { getImageProps } from "next/image";
import type { CSSProperties } from "react";
import { LAPTOP } from "@/lib/worlds";

/** The whole range in one picture: a square one for phones, a 3:1 one for wider screens. */
export default function RangeScene() {
  const common = { alt: "", priority: true, sizes: "100vw" };
  const phone = getImageProps({ ...common, src: "/hero/all-four-phone.jpg", width: 1254, height: 1254 }).props;
  const laptop = getImageProps({ ...common, src: "/hero/range-laptop.jpg", width: LAPTOP.w, height: LAPTOP.h }).props;
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden bg-[#8A6A48]" style={{ "--deep": "40, 24, 10" } as CSSProperties}>
      <picture>
        <source media="(max-width: 639.98px)" srcSet="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" />
        <source media="(min-width: 640px)" srcSet={laptop.srcSet} sizes="100vw" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img {...phone} style={undefined} alt="" className="absolute inset-0 h-full w-full object-cover object-[50%_36%] sm:object-[85%_50%]" />
      </picture>
      <div className="shade absolute inset-0 hidden sm:block" />
    </div>
  );
}
