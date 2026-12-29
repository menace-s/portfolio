import { ScrollMotion } from "@/components/motion/scroll-motion";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { About } from "@/components/sections/about";

export default function Home() {
  return (
    <>
      <a className="skip" href="#contenu">
        Aller au contenu
      </a>
      <Navbar />
      <main id="contenu">
        <Hero />
        <Projects />
        <About />
      </main>
      <Footer />
      <ScrollMotion />
    </>
  );
}
