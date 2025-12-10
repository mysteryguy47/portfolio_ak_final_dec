import { useEffect, useState } from "react";
import { Code, Zap, Rocket, Brain } from "lucide-react";

interface Stat {
  icon: typeof Code;
  label: string;
  value: string;
  color: string;
}

const stats: Stat[] = [
  { icon: Code, label: "Lines of Code", value: "25K+", color: "text-blue-400" },
  { icon: Zap, label: "Projects Built", value: "8+", color: "text-yellow-400" },
  { icon: Rocket, label: "Deployments", value: "12+", color: "text-green-400" },
  { icon: Brain, label: "AI Models", value: "5+", color: "text-purple-400" },
];

export default function FloatingStats() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById("floating-stats");
    if (element) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      id="floating-stats"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-background relative overflow-hidden"
    >
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-primary/20 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className={`group relative border-2 border-primary/20 bg-card/50 p-6 md:p-8 hover:border-primary/50 transition-all duration-500 hover-elevate ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-sm" />

                <div className="relative z-10 text-center space-y-4">
                  <div className="flex justify-center">
                    <div className="p-4 bg-primary/10 rounded-lg group-hover:scale-110 transition-transform">
                      <Icon className={`h-8 w-8 ${stat.color}`} />
                    </div>
                  </div>
                  <div>
                    <div className={`font-display font-black text-4xl md:text-5xl ${stat.color} mb-2`}>
                      {stat.value}
                    </div>
                    <div className="font-mono text-xs md:text-sm text-muted-foreground uppercase tracking-wide">
                      {stat.label}
                    </div>
                  </div>
                </div>

                {/* Corner accents */}
                <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-primary/30" />
                <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-primary/30" />
              </div>
            );
          })}
        </div>

        {/* Fun fact */}
        <div className="mt-12 text-center">
          <p className="font-mono text-sm text-muted-foreground">
            *Stats may vary. Code quality is always 100% 🔥
          </p>
        </div>
      </div>
    </section>
  );
}

