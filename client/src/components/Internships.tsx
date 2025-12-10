import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useSoundEffects } from "@/hooks/useSoundEffects";

interface Internship {
  id: string;
  company: string;
  role: string;
  duration: string;
  location: string;
  achievements: string[];
  impact: string;
  color: string;
}

const internships: Internship[] = [
  {
    id: "blackmonkey",
    company: "BlackMonkey",
    role: "Full Stack Developer (AI Automation, Robotics & IoT EdTech)",
    duration: "Jan 2026 - Jul 2026",
    location: "On-Site",
    achievements: [
      "Developed AI-driven automation modules for robotics, IoT, and drone learning platforms using Python, FastAPI, and C++ for Arduino",
      "Architected scalable educational platform infrastructure with MongoDB and AWS Cloud",
      "Enabled real-time performance tracking and analytics for 70+ students",
      "Improved system intelligence and interactivity across educational platforms"
    ],
    impact: "Enabled scalable learning for 70+ students, real-time analytics, and AI-driven learning modules.",
    color: "from-blue-500/20 to-blue-600/20"
  },
  {
    id: "ibm",
    company: "IBM CSRBOX",
    role: "Front End Developer Intern",
    duration: "Jul 2025 - Aug 2025",
    location: "Remote",
    achievements: [
      "Developed AI-integrated e-commerce platform for medical prosthetics and accessibility tools",
      "Improved user experience through intelligent interfaces and donation workflows",
      "Enabled smart recommendations and donor matching via ML API integration",
      "Increased patient engagement by ~30%"
    ],
    impact: "Increased patient engagement by ~30% through AI-powered recommendations.",
    color: "from-green-500/20 to-green-600/20"
  },
  {
    id: "coltri",
    company: "Coltri Marthub Pvt Ltd",
    role: "AI Automation Intern",
    duration: "Nov 2024 - Jan 2025",
    location: "On-Site",
    achievements: [
      "Developed backend automation pipelines using Python",
      "Reduced manual effort by ~45% through API and webhook integration",
      "Architected AI-powered automation solutions for seamless client delivery",
      "Improved workflow efficiency and system reliability"
    ],
    impact: "Reduced manual effort by ~45% and improved workflow efficiency.",
    color: "from-purple-500/20 to-purple-600/20"
  },
];

export default function Internships() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { playSound } = useSoundEffects();

  const next = () => {
    playSound("swipe");
    setCurrentIndex((prev) => (prev + 1) % internships.length);
  };

  const prev = () => {
    playSound("swipe");
    setCurrentIndex((prev) => (prev - 1 + internships.length) % internships.length);
  };

  const current = internships[currentIndex];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-card/30" id="experience">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-20">
          <h2 className="font-brutalist font-black text-5xl sm:text-6xl md:text-7xl text-foreground uppercase mb-6 tracking-tighter">
            <span className="text-primary">//</span> EXPERIENCE
          </h2>
          <p className="font-mono text-sm sm:text-base text-muted-foreground tracking-wide">
            Real-world impact across leading tech companies
          </p>
        </div>

        {/* Tape Deck Card Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Navigation */}
          <div className="flex items-center justify-between mb-8">
            <Button
              variant="outline"
              size="icon"
              onClick={prev}
              disabled={internships.length <= 1}
              className="hover-elevate active-elevate-2 border-primary/30 disabled:opacity-50 disabled:cursor-not-allowed"
              data-testid="button-prev-internship"
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>

            {/* Counter */}
            <div className="font-mono text-sm text-muted-foreground" data-testid="text-internship-counter">
              <span className="text-primary font-bold text-lg">{currentIndex + 1}</span> / {internships.length}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={next}
              disabled={internships.length <= 1}
              className="hover-elevate active-elevate-2 border-primary/30 disabled:opacity-50 disabled:cursor-not-allowed"
              data-testid="button-next-internship"
            >
              <ChevronRight className="h-6 w-6" />
            </Button>
          </div>

          {/* Tape Deck Card */}
          <div 
            className="relative border-2 border-primary/30 bg-card p-8 md:p-12 transition-all duration-500"
            key={current.id}
            data-testid={`card-internship-${current.id}`}
          >
            {/* VHS/Cassette aesthetic header */}
            <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${current.color}`} />
            
            {/* Label area */}
            <div className="mb-8 pb-6 border-b-2 border-dashed border-primary/20">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <div className="font-display font-black text-3xl md:text-4xl text-foreground mb-2" data-testid={`text-company-${current.id}`}>
                    {current.company}
                  </div>
                  <div className="font-brutalist font-bold text-xl text-primary mb-1" data-testid={`text-role-${current.id}`}>
                    {current.role}
                  </div>
                  <div className="font-mono text-sm text-muted-foreground">
                    {current.duration} • {current.location}
                  </div>
                </div>
                <Badge className="bg-primary text-primary-foreground font-mono text-xs whitespace-nowrap">
                  INTERNSHIP #{currentIndex + 1}
                </Badge>
              </div>
            </div>

            {/* Track listing (achievements) */}
            <div className="space-y-4 mb-6">
              {current.achievements.map((achievement, index) => (
                <div 
                  key={index}
                  className="flex gap-4 items-start group"
                  data-testid={`text-achievement-${index}`}
                >
                  <div className="font-mono text-primary font-bold text-sm mt-1 min-w-[2rem]">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                  <p className="font-sans text-muted-foreground group-hover:text-foreground transition-colors">
                    {achievement}
                  </p>
                </div>
              ))}
            </div>

            {/* Impact metric (duration timestamp) */}
            <div className="mt-8 pt-6 border-t-2 border-dashed border-primary/20">
              <div className="flex items-center justify-between">
                <div className="font-mono text-xs text-muted-foreground uppercase">
                  Impact Metric
                </div>
                <div className="font-brutalist font-bold text-lg text-primary" data-testid={`text-impact-${current.id}`}>
                  {current.impact}
                </div>
              </div>
            </div>

            {/* Corner tape */}
            <div className="absolute top-4 right-4 w-12 h-12 border-2 border-primary/30 rotate-12 bg-primary/5" />
            <div className="absolute bottom-4 left-4 w-12 h-12 border-2 border-primary/30 -rotate-12 bg-primary/5" />
          </div>

          {/* Dots indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {internships.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex 
                    ? "bg-primary w-8" 
                    : "bg-primary/30 hover-elevate"
                }`}
                aria-label={`Go to internship ${index + 1}`}
                data-testid={`button-dot-${index}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
