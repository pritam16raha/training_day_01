import Image, { StaticImageData } from "next/image";

import bigData from "@/assets/images/01_data_analytics.png";
import consultancy from "@/assets/images/02_consultancy.png";
import hr from "@/assets/images/03_hr.png";
import cyber from "@/assets/images/04_cyber.png";
import consultancy2 from "@/assets/images/05_consult.png";
import sustain from "@/assets/images/06_sustain.png";
import cloud from "@/assets/images/07_cloud.png";
import metaverse from "@/assets/images/08_meta.png";

type Service = { title: string; img: StaticImageData };

const SERVICES: Service[] = [
  { title: "Big Data & Analytics", img: bigData },
  { title: "Consultancy", img: consultancy },
  { title: "HR & staffing", img: hr },
  { title: "Cybersecurity", img: cyber },
  { title: "Consultancy", img: consultancy2 },
  { title: "Sustainability", img: sustain },
  { title: "Cloud", img: cloud },
  { title: "Metaverse", img: metaverse },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16"
    >
      <h2 className="text-white text-2xl font-semibold mb-6">Services</h2>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((s, i) => (
          <article
            key={i}
            className="group relative h-[300px] rounded-xl overflow-hidden"
          >
            <Image
              src={s.img}
              alt={s.title}
              fill
              priority={i < 4}
              className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
            />

            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/45 transition-colors" />

            <div className="absolute left-4 top-4 right-4">
              <h3 className="text-white font-semibold text-lg leading-tight drop-shadow">
                {s.title}
              </h3>
            </div>

            <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/35 to-transparent" />

            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/25 to-transparent" />
          </article>
        ))}
      </div>
    </section>
  );
}
