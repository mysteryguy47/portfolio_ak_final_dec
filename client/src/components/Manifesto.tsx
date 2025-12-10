import { useEffect, useRef, useState } from "react";

export default function Manifesto() {
  const [isVisible, setIsVisible] = useState(false);
  const manifestoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (manifestoRef.current) {
      observer.observe(manifestoRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={manifestoRef}
      className="relative py-32 px-4 sm:px-6 lg:px-8 overflow-hidden bg-background"
      id="manifesto"
    >
      {/* Angular bracket decorations */}
      <div className="absolute top-10 left-4 text-primary/20 font-mono text-9xl select-none pointer-events-none">
        {"<"}
      </div>
      <div className="absolute bottom-10 right-4 text-primary/20 font-mono text-9xl select-none pointer-events-none">
        {"/>"}
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="space-y-12">
          {/* Title */}
          <div 
            className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <h2 className="font-brutalist font-black text-4xl sm:text-5xl md:text-6xl text-primary uppercase tracking-tighter mb-12">
              // PERSONAL MANIFESTO
            </h2>
          </div>

          {/* Manifesto Text */}
          <div className="space-y-8 max-w-5xl" data-testid="text-manifesto">
            <div 
              className={`transition-all duration-700 delay-100 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
            >
              <p className="font-brutalist font-black text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-none text-foreground uppercase tracking-tighter">
                I DON'T BUILD
              </p>
              <p className="font-brutalist font-black text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-none text-primary uppercase tracking-tighter mt-2">
                TEMPLATES.
              </p>
              <p className="font-brutalist font-black text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-none text-foreground uppercase tracking-tighter mt-2">
                I BUILD
              </p>
              <p className="font-brutalist font-black text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-none text-primary uppercase tracking-tighter mt-2">
                INTELLIGENCE.
              </p>
            </div>

            <div 
              className={`transition-all duration-700 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
            >
              <p className="font-mono text-base sm:text-lg text-muted-foreground leading-relaxed max-w-3xl">
                Systems that think, adapt, and deliver real-world impact.
              </p>
            </div>

            <div 
              className={`transition-all duration-700 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
            >
              <p className="font-brutalist font-bold text-2xl sm:text-3xl text-foreground uppercase tracking-tight">
                No fluff. No shortcuts.
              </p>
              <p className="font-brutalist font-bold text-2xl sm:text-3xl text-primary uppercase tracking-tight mt-2">
                Just engineering done right.
              </p>
            </div>
          </div>

          {/* Stats */}
          <div 
            className={`grid grid-cols-2 md:grid-cols-5 gap-6 pt-16 transition-all duration-700 delay-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <div className="text-center border border-primary/20 p-6 hover-elevate">
              <div className="font-display font-black text-3xl md:text-4xl text-primary mb-2" data-testid="text-stat-projects">3+</div>
              <div className="font-mono text-xs text-muted-foreground">Major Projects</div>
              <div className="font-mono text-xs text-foreground mt-1">Production-grade AI/Full-stack builds</div>
            </div>
            <div className="text-center border border-primary/20 p-6 hover-elevate">
              <div className="font-display font-black text-3xl md:text-4xl text-primary mb-2" data-testid="text-stat-internships">3</div>
              <div className="font-mono text-xs text-muted-foreground">Internships</div>
              <div className="font-mono text-xs text-foreground mt-1">Real-world industry experience</div>
            </div>
            <div className="text-center border border-primary/20 p-6 hover-elevate">
              <div className="font-display font-black text-3xl md:text-4xl text-primary mb-2" data-testid="text-stat-tech">15+</div>
              <div className="font-mono text-xs text-muted-foreground">Technologies</div>
              <div className="font-mono text-xs text-foreground mt-1">End-to-end engineering stack</div>
            </div>
            <div className="text-center border border-primary/20 p-6 hover-elevate">
              <div className="font-display font-black text-3xl md:text-4xl text-primary mb-2" data-testid="text-stat-impact">100%</div>
              <div className="font-mono text-xs text-muted-foreground">Dedication</div>
              <div className="font-mono text-xs text-foreground mt-1">Scalable. Tested. Documented.</div>
            </div>
            <div className="text-center border border-primary/20 p-6 hover-elevate">
              <div className="font-display font-black text-3xl md:text-4xl text-primary mb-2">0%</div>
              <div className="font-mono text-xs text-muted-foreground">Fear of Refactoring</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
