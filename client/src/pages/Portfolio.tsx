import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import Projects from "@/components/Projects";
import Internships from "@/components/Internships";
import Achievements from "@/components/Achievements";
import FloatingStats from "@/components/FloatingStats";
import TechPlayground from "@/components/TechPlayground";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <Hero />
      <Manifesto />
      <Projects />
      <Internships />
      <Achievements />
      <FloatingStats />
      <TechPlayground />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
