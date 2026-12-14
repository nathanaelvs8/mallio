import { MotionProvider } from "@/components/MotionProvider";
import { Nav } from "@/components/Nav";
import { RoutePath } from "@/components/RoutePath";
import { Area } from "@/components/sections/Area";
import { Benefits } from "@/components/sections/Benefits";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Pricing } from "@/components/sections/Pricing";
import { Problem } from "@/components/sections/Problem";
import { TryIt } from "@/components/sections/TryIt";
import { Video } from "@/components/sections/Video";

export default function Home() {
  return (
    <MotionProvider>
      <a
        href="#masalah"
        className="sr-only z-[90] rounded-full bg-cream px-5 py-3 font-bold text-plum-900 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Lewati ke konten
      </a>
      <Nav />
      <main className="relative">
        <RoutePath />
        <Hero />
        <Problem />
        <TryIt />
        <HowItWorks />
        <Benefits />
        <Pricing />
        <Video />
        <Area />
        <Contact />
      </main>
      <Footer />
    </MotionProvider>
  );
}
