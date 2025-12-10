import { useState } from "react";
import { ExternalLink, X, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useSoundEffects } from "@/hooks/useSoundEffects";

interface Project {
  id: string;
  title: string;
  tagline: string;
  problem: string;
  solution: string;
  impact: string;
  techStack: string[];
  category: string;
  role: string;
  liveDemo?: string;
}

const projects: Project[] = [
  {
    id: "electricity-forecasting",
    title: "ELECTRICITY FORECASTING SYSTEM",
    tagline: "TRANSFORMER-BASED AI MODEL FOR DELHI NCR",
    problem: "Delhi needs accurate 30-day electricity demand forecasting to reduce grid stress.",
    solution: "Built a Transformer-based AI model with OpenWeather integration.",
    impact: "17% improvement over classical models (R² = 0.91).",
    techStack: ["Python", "PyTorch", "scikit-learn", "FastAPI", "OpenWeather API", "Streamlit", "AWS", "NumPy", "Pandas"],
    category: "AI/ML",
    role: "AI Engineer + Backend Architect",
    liveDemo: "https://electricity-forecast.demo.com"
  },
  {
    id: "blackmonkey",
    title: "BLACKMONKEY EDTECH",
    tagline: "NEXT-GEN STEM PLATFORM FOR KIDS",
    problem: "Kids need accessible, engaging STEM education platforms for robotics, IoT, and drone learning.",
    solution: "Built a full-stack EdTech platform with payment gateway integration, Gemini API for AI-powered recommendations, and real-time analytics.",
    impact: "Enabled scalable learning for 70+ students with real-time progress tracking and AI-driven personalized modules.",
    techStack: ["React", "Node.js", "Express", "MongoDB", "JWT Auth", "Razorpay API", "Gemini API", "Stripe", "Firebase", "AWS S3", "Redis"],
    category: "FULL-STACK",
    role: "Full Stack Developer",
    liveDemo: "https://blackmonkey.edtech.com"
  },
  {
    id: "career-coach",
    title: "CAREER COACH",
    tagline: "AI-POWERED COVER LETTER GENERATOR & RESUME ANALYZER",
    problem: "Job applicants waste hours manually tailoring resumes and cover letters for each application.",
    solution: "Developed an AI-powered platform with NLP algorithms that analyzes resumes and generates personalized cover letters.",
    impact: "~85% accuracy in resume-job matching, saving ~80% recruiter and applicant time.",
    techStack: ["Django", "Flask", "Node.js", "ReactJS", "NLP", "OpenAI API", "MongoDB"],
    category: "AI/ML",
    role: "ML Research + Deployment",
    liveDemo: "https://career-coach.demo.com"
  }
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const { playSound } = useSoundEffects();
  
  const handleProjectClick = (project: Project) => {
    playSound("click");
    setSelectedProject(project);
  };

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-background" id="projects">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-20">
          <h2 className="font-brutalist font-black text-5xl sm:text-6xl md:text-7xl text-foreground uppercase mb-6 tracking-tighter">
            <span className="text-primary">//</span> PROJECTS
          </h2>
          <p className="font-mono text-sm sm:text-base text-muted-foreground tracking-wide">
            Production-ready systems that solve real problems
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="group relative border-2 border-primary/30 bg-card p-8 hover-elevate active-elevate-2 cursor-pointer transition-all duration-300 hover:scale-105"
              onClick={() => handleProjectClick(project)}
              onMouseEnter={() => playSound("hover")}
              style={{ animationDelay: `${index * 100}ms` }}
              data-testid={`card-project-${project.id}`}
            >
              {/* Category Badge */}
              <div className="absolute -top-3 -right-3 bg-primary text-primary-foreground px-4 py-1 font-mono text-xs font-bold rotate-3">
                {project.category}
              </div>

              {/* Glow effect on hover */}
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

              {/* Content */}
              <div className="relative z-10 space-y-4">
                <div>
                  <h3 className="font-brutalist font-black text-2xl sm:text-3xl text-foreground mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="font-mono text-xs text-primary uppercase tracking-wide mb-2">
                    {project.tagline}
                  </p>
                  <Badge variant="secondary" className="font-mono text-xs bg-primary/10 border-primary/30 text-primary">
                    {project.role}
                  </Badge>
                </div>

                <div className="space-y-2">
                  <p className="font-sans text-sm text-foreground">
                    <span className="font-bold">Problem:</span> {project.problem}
                  </p>
                  <p className="font-sans text-sm text-muted-foreground">
                    <span className="font-bold">Solution:</span> {project.solution}
                  </p>
                  <p className="font-sans text-sm text-primary font-bold">
                    <span className="font-bold">Impact:</span> {project.impact}
                  </p>
                </div>

                {/* Tech Stack Preview */}
                <div className="flex flex-wrap gap-2">
                  {project.techStack.slice(0, 5).map((tech) => (
                    <Badge 
                      key={tech} 
                      variant="secondary"
                      className="font-mono text-xs bg-background border border-primary/20"
                    >
                      {tech}
                    </Badge>
                  ))}
                  {project.techStack.length > 5 && (
                    <Badge variant="secondary" className="font-mono text-xs">
                      +{project.techStack.length - 5} more
                    </Badge>
                  )}
                </div>

                {/* View Details & Live Demo */}
                <div className="pt-4 flex items-center justify-between gap-4">
                  <span className="font-brutalist font-bold text-primary uppercase text-sm group-hover:underline">
                    View Details →
                  </span>
                  {project.liveDemo && (
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => {
                        e.stopPropagation();
                        playSound("click");
                      }}
                      className="group/demo flex items-center gap-1 font-mono text-xs text-primary hover:text-primary/80 transition-colors"
                    >
                      <Rocket className="h-3 w-3 group-hover/demo:translate-y-[-2px] transition-transform" />
                      <span>LIVE</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-primary/50" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-primary/50" />
            </div>
          ))}
        </div>
      </div>

      {/* Project Modal */}
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-card border-2 border-primary/30" data-testid="dialog-project-details">
          <DialogHeader>
            <DialogTitle className="font-brutalist font-black text-3xl text-foreground pr-8" data-testid="text-project-modal-title">
              {selectedProject?.title}
            </DialogTitle>
            <DialogDescription className="font-mono text-sm text-primary uppercase tracking-wide">
              {selectedProject?.tagline}
            </DialogDescription>
          </DialogHeader>
          
          {selectedProject && (
            <div className="space-y-6 pt-4">
              <div>
                <Badge className="bg-primary text-primary-foreground">
                  {selectedProject.category}
                </Badge>
              </div>

              <div>
                <Badge className="bg-primary text-primary-foreground mb-4">
                  {selectedProject.role}
                </Badge>
              </div>

              <div>
                <h4 className="font-brutalist font-bold text-xl text-foreground mb-3">PROBLEM</h4>
                <p className="font-sans text-foreground leading-relaxed">
                  {selectedProject.problem}
                </p>
              </div>

              <div>
                <h4 className="font-brutalist font-bold text-xl text-foreground mb-3">SOLUTION</h4>
                <p className="font-sans text-muted-foreground leading-relaxed">
                  {selectedProject.solution}
                </p>
              </div>

              <div>
                <h4 className="font-brutalist font-bold text-xl text-foreground mb-3">IMPACT</h4>
                <p className="font-sans text-primary font-bold leading-relaxed border-l-4 border-primary/50 pl-4">
                  {selectedProject.impact}
                </p>
              </div>

              <div>
                <h4 className="font-brutalist font-bold text-xl text-foreground mb-3">TECH STACK</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech) => (
                    <Badge 
                      key={tech} 
                      variant="secondary"
                      className="font-mono text-sm bg-background border border-primary/20"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-primary/20 space-y-4">
                {selectedProject.liveDemo && (
                  <div className="flex justify-center">
                    <Button
                      asChild
                      className="font-brutalist font-bold bg-primary hover:bg-primary/90 group"
                      onClick={(e) => {
                        e.stopPropagation();
                        playSound("click");
                      }}
                    >
                      <a href={selectedProject.liveDemo} target="_blank" rel="noopener noreferrer">
                        <Rocket className="mr-2 h-4 w-4 group-hover:translate-y-[-2px] transition-transform" />
                        LAUNCH LIVE DEMO
                        <ExternalLink className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                )}
                <p className="font-mono text-sm text-muted-foreground text-center">
                  Contact me to learn more about this project
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
