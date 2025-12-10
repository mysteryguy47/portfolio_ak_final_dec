import { useEffect, useRef, useState } from "react";
import { Star, Quote } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useSoundEffects } from "@/hooks/useSoundEffects";

interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  featured: boolean;
}

const testimonials: Testimonial[] = [
  {
    id: "self-review",
    name: "Ayush Khurana",
    role: "Myself",
    company: "Self-Review",
    content: "Ayush builds systems that are clean, scalable, and actually deployable. His AI + full-stack blend makes him stand out.",
    rating: 5,
    featured: true
  }
];

export default function Testimonials() {
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set());
  const sectionRef = useRef<HTMLDivElement>(null);
  const { playSound } = useSoundEffects();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisibleItems(prev => new Set([...prev, 0]));
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const featured = testimonials.find(t => t.featured);

  return (
    <section 
      ref={sectionRef}
      className="py-24 px-4 sm:px-6 lg:px-8 bg-card/30 relative overflow-hidden" 
      id="testimonials"
    >
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="mb-20">
          <h2 className="font-brutalist font-black text-5xl sm:text-6xl md:text-7xl text-foreground uppercase mb-6 tracking-tighter">
            <span className="text-primary">//</span> TESTIMONIALS
          </h2>
          <p className="font-mono text-sm sm:text-base text-muted-foreground tracking-wide">
            What people say about my work
          </p>
        </div>

        {/* Featured Testimonial (Self Review) */}
        {featured && (
          <div 
            className={`max-w-4xl mx-auto transition-all duration-700 ${
              visibleItems.has(0) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div 
              className="relative border-4 border-primary/50 bg-card p-8 md:p-12 hover-elevate transition-all duration-300 cursor-pointer"
              onClick={() => playSound("click")}
              onMouseEnter={() => playSound("hover")}
            >
              {/* Glow effect */}
              <div className="absolute inset-0 bg-primary/10 opacity-0 hover:opacity-100 transition-opacity pointer-events-none" />
              
              {/* Quote icon */}
              <div className="absolute top-4 left-4 text-primary/20">
                <Quote className="h-16 w-16" />
              </div>

              <div className="relative z-10">
                {/* Content */}
                <p className="font-sans text-lg md:text-xl text-foreground leading-relaxed mb-6 italic">
                  "{featured.content}"
                </p>

                {/* Author */}
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <div className="font-brutalist font-bold text-xl text-foreground">
                      — {featured.name}
                    </div>
                    <div className="font-mono text-sm text-primary">
                      {featured.role} (because someone had to say it)
                    </div>
                  </div>
                </div>
              </div>

              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-primary" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-primary" />
            </div>
          </div>
        )}

      </div>
    </section>
  );
}

