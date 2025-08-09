import BackgroundBanner from "./__components/BackgroundBanner";
import Hero from "./__components/Hero";
import Services from "./__components/Services";


export default function Home() {
  return (
    <main className="relative">
      <BackgroundBanner />
      <Hero />
      <Services />
    </main>
  )
}
