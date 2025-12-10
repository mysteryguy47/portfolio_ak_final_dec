import { useEffect, useRef, useState } from "react";
import { Award, BookOpen, Code, Trophy } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: typeof Award;
  category: string;
}

const achievements: Achievement[] = [
  {
    id: "research",
    title: "Published Research Paper",
    description: "Transformer-based Electricity Forecasting (2025)",
    icon: BookOpen,
    category: "RESEARCH"
  },
  {
    id: "sih",
    title: "Smart India Hackathon 2024",
    description: "Semi-Finalist",
    icon: Trophy,
    category: "COMPETITION"
  },
  {
    id: "robotics",
    title: "IRC Robotics League",
    description: "2nd Place",
    icon: Trophy,
    category: "COMPETITION"
  },
  {
    id: "aws",
    title: "AWS Cloud Practitioner",
    description: "Certified",
    icon: Award,
    category: "CERTIFICATION"
  },
  {
    id: "ml",
    title: "Machine Learning Certification",
    description: "Codecademy",
    icon: Code,
    category: "CERTIFICATION"
  }
];

export default function Achievements() {
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set());
  const [shakeItems, setShakeItems] = useState<Set<number>>(new Set());
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          achievements.forEach((_, index) => {
            setTimeout(() => {
              setVisibleItems(prev => new Set([...prev, index]));
              setTimeout(() => {
                setShakeItems(prev => new Set([...prev, index]));
                setTimeout(() => {
                  setShakeItems(prev => {
                    const newSet = new Set(prev);
                    newSet.delete(index);
                    return newSet;
                  });
                }, 500);
              }, 400);
            }, index * 150);
          });
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="py-24 px-4 sm:px-6 lg:px-8 bg-background" 
      id="achievements"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-20">
          <h2 className="font-brutalist font-black text-5xl sm:text-6xl md:text-7xl text-foreground uppercase mb-6 tracking-tighter">
            <span className="text-primary">//</span> ACHIEVEMENTS
          </h2>
          <p className="font-mono text-sm sm:text-base text-muted-foreground tracking-wide">
            Recognition and continuous growth
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            const isVisible = visibleItems.has(index);
            const isShaking = shakeItems.has(index);

            return (
              <div
                key={achievement.id}
                className={`relative border-2 border-primary/30 bg-card p-6 md:p-8 hover-elevate transition-all duration-500 ${
                  isVisible ? "opacity-100 animate-drop-in" : "opacity-0"
                } ${isShaking ? "animate-shake" : ""}`}
                style={{ 
                  animationDelay: `${index * 100}ms`,
                }}
                data-testid={`card-achievement-${achievement.id}`}
              >
                {/* Category badge */}
                <Badge 
                  variant="secondary" 
                  className="absolute -top-3 right-4 bg-primary text-primary-foreground font-mono text-xs"
                >
                  {achievement.category}
                </Badge>

                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className="flex-shrink-0 w-14 h-14 border-2 border-primary/50 bg-primary/10 flex items-center justify-center">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 space-y-2">
                    <h3 className="font-brutalist font-bold text-xl md:text-2xl text-foreground">
                      {achievement.title}
                    </h3>
                    <p className="font-sans text-muted-foreground leading-relaxed">
                      {achievement.description}
                    </p>
                  </div>
                </div>

                {/* Corner accent */}
                <div className="absolute bottom-0 right-0 w-0 h-0 border-b-[20px] border-b-primary/20 border-l-[20px] border-l-transparent" />
              </div>
            );
          })}
        </div>

        {/* Additional info */}
        <div className="mt-16 text-center">
          <p className="font-mono text-muted-foreground">
            Building autonomous, self-improving AI systems that actually work in production.
          </p>
        </div>
      </div>
    </section>
  );
}
