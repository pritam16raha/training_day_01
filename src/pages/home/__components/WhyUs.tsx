import Image from "next/image";

import rightImg from "@/assets/images/ai_img_right.png";
import aiImg from "@/assets/images/ai_img_left.png";

export default function WhyUs() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <p className="text-neutral-400 text-sm sm:text-base">
        The reason why Blackcoffer stands out
      </p>
      <h2 className="mt-2 text-2xl sm:text-3xl lg:text-[28px] font-extrabold text-white">
        Blackcoffer Unfolds Solutions To Everything
      </h2>

      <div className="mt-6 lg:mt-8 rounded-tl-[58px] rounded-bl-[58px] rounded-br-[58px] overflow-hidden ring-1 ring-white/15 bg-white/[0.02]">
        <div className="grid md:grid-cols-4 h-[560px]">
          <div className="md:col-span-3 grid grid-rows-3 divide-y divide-white/10">
            <div className="grid grid-cols-[1fr_1fr_1.6fr] divide-x divide-white/10">
              <div className="bg-black/40 text-white p-6 sm:p-8">
                <div className="text-3xl sm:text-4xl font-extrabold">12+</div>
                <div className="mt-3 text-base sm:text-lg text-neutral-200 whitespace-pre-line">
                  {`Years of\nExperience`}
                </div>
              </div>

              <div className="bg-black/40 text-white p-6 sm:p-8">
                <div className="text-3xl sm:text-4xl font-extrabold">100+</div>
                <div className="mt-3 text-base sm:text-lg text-neutral-200">
                  Clients
                </div>
              </div>

              <div className="bg-black/40 text-white p-6 sm:p-8">
                <div className="text-3xl sm:text-4xl font-extrabold">97%</div>
                <div className="mt-3 text-base sm:text-lg text-neutral-200 whitespace-pre-line">
                  {`Client Retention\nRate`}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-[1.6fr_1fr_1fr] divide-x divide-white/10">
              <div className="relative isolate overflow-hidden">
                <Image
                  src={aiImg}
                  alt="AI solutions"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/55" />
                <div className="relative text-white p-6 sm:p-8">
                  <div className="text-3xl sm:text-4xl font-extrabold">40+</div>
                  <div className="mt-3 text-base sm:text-lg text-neutral-200">
                    AI solutions
                  </div>
                </div>
              </div>

              <div className="bg-black/40 text-white p-6 sm:p-8">
                <div className="text-3xl sm:text-4xl font-extrabold">350+</div>
                <div className="mt-3 text-base sm:text-lg text-neutral-200">
                  Employees
                </div>
              </div>

              <div className="bg-black/40 text-white p-6 sm:p-8">
                <div className="text-3xl sm:text-4xl font-extrabold">2+</div>
                <div className="mt-3 text-base sm:text-lg text-neutral-200">
                  Countries
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 divide-x divide-white/10">
              <div className="bg-black/40 text-white p-6 sm:p-8">
                <div className="text-3xl sm:text-4xl font-extrabold">80+</div>
                <div className="mt-3 text-base sm:text-lg text-neutral-200">
                  Big Data Solutions
                </div>
              </div>

              <div className="bg-black/40 text-white p-6 sm:p-8 col-span-2">
                <p className="text-neutral-400">Dedicated to</p>
                <p className="mt-3 text-xl sm:text-2xl font-bold leading-relaxed">
                  Providing Top-Notch Big Data
                  <br />
                  Analytics &amp; BI Services
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <Image
              src={rightImg}
              alt="Team"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/25" />
          </div>
        </div>
      </div>
    </section>
  );
}
