import Navbar from "@/components/Navbar";
import Hero from "@/sections/Hero";
import About from "@/sections/About";
import ResearchTools from "@/sections/ResearchTools";
import Project from "@/sections/Project";
import ResearchJourney from "@/sections/ResearchJourney";
import Resume from "@/sections/Resume";
import Contact from "@/sections/Contact";
import Footer from "@/sections/Footer";
export default function Home() {
  return (
    <main className="min-h-screen">

      <Navbar />

      <Hero />

      <About />

      <ResearchTools />

      <Project />
       
       <Resume />

      <ResearchJourney />
      <Contact />
<Footer />
    </main>
  );
}