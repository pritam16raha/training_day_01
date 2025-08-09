"use client";

import Image from "next/image";

import icConsistency from "@/assets/icons/01_consistency.svg";
import ic02 from "@/assets/icons/02.svg";
import ic03 from "@/assets/icons/03.svg";
import ic04 from "@/assets/icons/04.svg";
import ic05 from "@/assets/icons/05.svg";
import ic06 from "@/assets/icons/06.svg";

type Item = { title: string; src: string };

const ITEMS: Item[] = [
  { title: "Consistency", src: icConsistency },
  { title: "Improvement", src: ic02 },
  { title: "Branching", src: ic03 },
  { title: "Expertise", src: ic04 },
  { title: "Security", src: ic05 },
  { title: "Transparency", src: ic06 },
];

export default function Differentiators() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h2 className="text-center text-white text-3xl sm:text-4xl font-extrabold">
        What Makes Us Different
      </h2>

      <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-10 place-items-center">
        {ITEMS.map(({ title, src }, i) => (
          <div key={i} className="flex flex-col items-center">
            <div
              className="
                  w-[84px] h-[84px]
                  rounded-[8px]
                  bg-[#1C1C1C]
                  ring-1 ring-[#454545]
                  flex items-center justify-center
                "
            >
              <Image
                src={src}
                alt={title}
                width={84}
                height={84}
                priority={i < 2}
              />
            </div>

            <p className="mt-4 text-sm text-neutral-300">{title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
