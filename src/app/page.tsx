import Hero from "@/components/sections/hero/Hero";
import About from "@/components/sections/about/About";
import Work from "@/components/sections/work/Work";
import Skills from "@/components/sections/skills/Skills";
import Reels from "@/components/sections/reels/Reels";
import Process from "@/components/sections/process/Process";
import Contact from "@/components/sections/contact/Contact";
import TornEdge from "@/components/decor/TornEdge";

// The page is just the sections in order. Each section owns its own layout and content.
export default function HomePage() {
  return (
    <main id="main">
      <Hero />
      <About index={1} />
      <Work index={2} />
      <TornEdge from="bg-paper" to="fill-brand" seed={5} />
      <Skills index={3} />
      <TornEdge from="bg-brand" to="fill-paper-deep" seed={3} />
      <Reels index={4} />
      <TornEdge from="bg-paper-deep" to="fill-paper" seed={11} />
      <Process index={5} />
      <TornEdge from="bg-paper" to="fill-ink" seed={7} />
      <Contact index={6} />
    </main>
  );
}
