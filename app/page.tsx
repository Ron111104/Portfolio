import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Work from "@/components/Work";
import Research from "@/components/Research";
import Projects from "@/components/Projects";
import Toolkit from "@/components/Toolkit";
import Contact from "@/components/Contact";
import Motion from "@/components/Motion";

export default function Home() {
  return (
    <Motion>
      <Nav />
      <main>
        <Hero />
        <About />
        <Work />
        <Research />
        <Projects />
        <Toolkit />
        <Contact />
      </main>
    </Motion>
  );
}
