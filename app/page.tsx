import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Research from "../components/Research";
import Education from "../components/Education";
import Experience from "../components/Experience";
import Certifications from "../components/Certifications";
import Contact from "../components/Contact";


export default function Home() {
  return (
    <main className="bg-black">
       <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Research />
      <Education />
      <Experience />
      <Certifications />
      <Contact />
    </main>
  );
}