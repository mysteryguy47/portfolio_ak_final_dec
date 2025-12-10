import { useState } from "react";
import { Badge } from "@/components/ui/badge";

interface Skill {
  name: string;
  category: "languages-frameworks" | "ai-ml" | "cloud-devops" | "database";
  interaction: "spark" | "pulse" | "glitch" | "drift" | "breakout";
}

const skills: Skill[] = [
  // Languages & Frameworks
  { name: "Python", category: "languages-frameworks", interaction: "spark" },
  { name: "JavaScript", category: "languages-frameworks", interaction: "glitch" },
  { name: "FastAPI", category: "languages-frameworks", interaction: "pulse" },
  { name: "Flask", category: "languages-frameworks", interaction: "pulse" },
  { name: "ReactJS", category: "languages-frameworks", interaction: "breakout" },
  // AI / ML Stack
  { name: "ML Models", category: "ai-ml", interaction: "pulse" },
  { name: "Transformers", category: "ai-ml", interaction: "pulse" },
  { name: "LangChain", category: "ai-ml", interaction: "pulse" },
  { name: "APIs (Gemini/Open Weather)", category: "ai-ml", interaction: "spark" },
  { name: "VectorDB", category: "ai-ml", interaction: "pulse" },
  // Cloud & DevOps
  { name: "AWS", category: "cloud-devops", interaction: "drift" },
  { name: "Google Cloud", category: "cloud-devops", interaction: "drift" },
  { name: "Docker", category: "cloud-devops", interaction: "breakout" },
  { name: "REST APIs", category: "cloud-devops", interaction: "pulse" },
  { name: "Git", category: "cloud-devops", interaction: "pulse" },
  // Databases
  { name: "MongoDB", category: "database", interaction: "pulse" },
  { name: "MySQL", category: "database", interaction: "pulse" },
  { name: "PostgreSQL", category: "database", interaction: "pulse" }
];

const categoryColors: Record<Skill["category"], string> = {
  "languages-frameworks": "bg-blue-500/20 border-blue-500/30 text-blue-400",
  "ai-ml": "bg-primary/20 border-primary/30 text-primary",
  "cloud-devops": "bg-purple-500/20 border-purple-500/30 text-purple-400",
  "database": "bg-orange-500/20 border-orange-500/30 text-orange-400"
};

export default function TechPlayground() {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [clickedSkill, setClickedSkill] = useState<string | null>(null);

  const handleClick = (skillName: string) => {
    setClickedSkill(skillName);
    setTimeout(() => setClickedSkill(null), 500);
  };

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-card/30" id="skills">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-20">
          <h2 className="font-brutalist font-black text-5xl sm:text-6xl md:text-7xl text-foreground uppercase mb-6 tracking-tighter">
            <span className="text-primary">//</span> TECH PLAYGROUND
          </h2>
          <p className="font-mono text-sm sm:text-base text-muted-foreground mb-8 tracking-wide">
            What I Use to Build Intelligent Systems.
          </p>
          
          {/* Legend */}
          <div className="flex flex-wrap gap-4 text-sm font-mono">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500/50 border border-blue-500" />
              <span className="text-muted-foreground">Languages & Frameworks</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-primary/50 border border-primary" />
              <span className="text-muted-foreground">AI / ML Stack</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-purple-500/50 border border-purple-500" />
              <span className="text-muted-foreground">Cloud & DevOps</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-orange-500/50 border border-orange-500" />
              <span className="text-muted-foreground">Databases</span>
            </div>
          </div>
        </div>

        {/* Skills Grid */}
        <div className="flex flex-wrap gap-3 md:gap-4 justify-center">
          {skills.map((skill, index) => {
            const isHovered = hoveredSkill === skill.name;
            const isClicked = clickedSkill === skill.name;

            return (
              <div
                key={skill.name}
                className="relative"
                onMouseEnter={() => setHoveredSkill(skill.name)}
                onMouseLeave={() => setHoveredSkill(null)}
                onClick={() => handleClick(skill.name)}
                style={{ animationDelay: `${index * 30}ms` }}
              >
                <Badge
                  className={`
                    px-4 py-2 md:px-6 md:py-3 font-mono text-sm md:text-base font-bold border-2 cursor-pointer
                    transition-all duration-300
                    ${categoryColors[skill.category]}
                    ${isHovered ? "scale-110 shadow-lg" : ""}
                    ${isClicked ? "animate-glitch" : ""}
                    hover-elevate active-elevate-2
                  `}
                  data-testid={`badge-skill-${skill.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {skill.name}
                </Badge>

                {/* Spark effect for Python/NLP */}
                {isHovered && skill.interaction === "spark" && (
                  <>
                    {[...Array(8)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute top-1/2 left-1/2 w-1 h-1 bg-primary rounded-full animate-sparkle pointer-events-none"
                        style={{
                          transform: `translate(-50%, -50%) translate(${Math.cos((i * Math.PI) / 4) * 30}px, ${Math.sin((i * Math.PI) / 4) * 30}px)`,
                          animationDelay: `${i * 0.1}s`
                        }}
                      />
                    ))}
                  </>
                )}

                {/* Pulse effect for most skills */}
                {isHovered && skill.interaction === "pulse" && (
                  <div className="absolute inset-0 border-2 border-primary/50 rounded-md animate-pulse pointer-events-none" />
                )}

                {/* Drift effect for Cloud */}
                {isHovered && skill.interaction === "drift" && (
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/20 to-transparent animate-float pointer-events-none" />
                )}

                {/* Glitch effect for JavaScript */}
                {isHovered && skill.interaction === "glitch" && (
                  <>
                    <div className="absolute inset-0 bg-primary/20 animate-glitch-subtle pointer-events-none" />
                  </>
                )}
              </div>
            );
          })}
        </div>

        {/* Additional Tools */}
        <div className="mt-16 pt-16 border-t-2 border-dashed border-primary/20">
          <h3 className="font-brutalist font-bold text-2xl text-foreground mb-6 uppercase">
            Additional Arsenal
          </h3>
          <div className="flex flex-wrap gap-3">
            {["Git", "REST APIs", "Bash Scripting", "Linux", "WebSockets", "NumPy", "Pandas", "Streamlit"].map((tool) => (
              <Badge
                key={tool}
                variant="secondary"
                className="px-4 py-2 font-mono text-sm border border-primary/10 hover-elevate cursor-default"
                data-testid={`badge-tool-${tool.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {tool}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
