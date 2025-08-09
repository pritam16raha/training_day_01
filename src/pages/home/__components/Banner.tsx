'use client'

import Image from 'next/image'
import banner from '@/assets/images/banner.png'

export default function Banner() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Image
          src={banner}
          alt=""
          priority
          fill
          className="object-cover object-center opacity-100"
        />
        <div className="absolute inset-0 bg-black/55" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="text-white font-extrabold leading-[0.95] tracking-tight">
              <span className="block text-5xl sm:text-6xl lg:text-[68px]">
                TOGETHER WE
              </span>
              <span className="mt-3 block text-5xl sm:text-6xl lg:text-[68px]">
                REINVENTED
              </span>
            </h1>
          </div>

          <div className="lg:col-span-5 lg:pl-6">
            <div className="h-[6px] w-16 bg-[#2451ff] mb-6 rounded-sm" />

            <p className="text-neutral-200/95 leading-relaxed text-base sm:text-[17px] max-w-md">
              Together, we can reinvent your business. Reinvention is about breaking industry norms.
              Our wide range of capabilities, ecosystem partnerships and unmatched industry expertise
              can help your business become the next best version of itself.
            </p>

            <div className="mt-8">
              <a
                href="#services"
                className="inline-flex items-center gap-3 text-white group"
              >
                <span className="text-lg font-semibold">See what we do</span>
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-sm bg-[#2451ff] group-hover:bg-[#1d44db] transition">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M8 5l7 7-7 7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
