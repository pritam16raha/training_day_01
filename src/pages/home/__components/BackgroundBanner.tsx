import Image from 'next/image'
import banner from '@/assets/images/banner.png'

export default function BackgroundBanner() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 -top-24 z-0 h-[1000px] md:h-[1200px] lg:h-[1350px]"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/50" />
      <Image src={banner} alt="" fill priority className="object-cover object-center opacity-90 select-none" />
    </div>
  )
}
