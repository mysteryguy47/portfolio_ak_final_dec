import { ArrowRight, Github, Linkedin, Mail, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSoundEffects } from "@/hooks/useSoundEffects";

export default function Hero() {
  const { playSound } = useSoundEffects();
  
  const scrollToSection = (id: string) => {
    playSound("click");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Animated scan-line effect */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent animate-scan-line" />
      </div>

      {/* Circuit board pattern background */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="currentColor" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Geometric shapes */}
      <div className="absolute top-20 left-10 w-32 h-32 border-4 border-primary/20 rotate-45" />
      <div className="absolute bottom-32 right-20 w-40 h-40 border-4 border-primary/10 rotate-12" />
      <div className="absolute top-1/3 right-1/4 w-24 h-24 bg-primary/5 rotate-45" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center space-y-4">
          {/* Glitch Name */}
          <div className="relative inline-block">
            <h1 
              className="font-display font-black text-7xl sm:text-8xl md:text-9xl tracking-tighter text-foreground leading-none"
              data-testid="text-hero-name"
            >
              AYUSH KHURANA
            </h1>
            <h1 
              className="absolute top-0 left-0 font-display font-black text-7xl sm:text-8xl md:text-9xl tracking-tighter text-primary opacity-70 animate-glitch-subtle leading-none"
              aria-hidden="true"
            >
              AYUSH KHURANA
            </h1>
            <h1 
              className="absolute top-0 left-0 font-display font-black text-7xl sm:text-8xl md:text-9xl tracking-tighter text-primary/50 opacity-50 leading-none"
              style={{ transform: "translate(3px, -3px)" }}
              aria-hidden="true"
            >
              AYUSH KHURANA
            </h1>
          </div>

          {/* Credibility Sub-headline */}
          <div>
            <p className="font-mono text-sm sm:text-base text-muted-foreground mx-auto tracking-wide whitespace-nowrap" data-testid="text-hero-subtitle">
              Full-Stack Developer × AI Engineer — Turning research into production systems.
            </p>
          </div>

          {/* Tagline */}
          <div>
            <p className="font-brutalist font-black text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-foreground max-w-5xl mx-auto leading-tight tracking-tight" data-testid="text-hero-tagline">
              Engineering AI-powered systems that scale, learn, and never break at 2 AM.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center justify-center gap-4 pt-4">
            <Button 
              variant="outline" 
              size="icon"
              className="hover-elevate active-elevate-2 border-primary/30 bg-background/50 backdrop-blur-sm"
              asChild
              data-testid="button-github"
            >
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                <Github className="h-5 w-5" />
              </a>
            </Button>
            <Button 
              variant="outline" 
              size="icon"
              className="hover-elevate active-elevate-2 border-primary/30 bg-background/50 backdrop-blur-sm"
              asChild
              data-testid="button-linkedin"
            >
              <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">
                <Linkedin className="h-5 w-5" />
              </a>
            </Button>
            <Button 
              variant="outline" 
              size="icon"
              className="hover-elevate active-elevate-2 border-primary/30 bg-background/50 backdrop-blur-sm"
              onClick={() => scrollToSection("contact")}
              data-testid="button-email"
            >
              <Mail className="h-5 w-5" />
            </Button>
          </div>

          {/* CTA */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="font-brutalist font-bold text-lg px-8 py-6 bg-primary hover-elevate active-elevate-2 group"
              onClick={() => scrollToSection("projects")}
              data-testid="button-view-work"
            >
              VIEW PROJECTS
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="font-brutalist font-bold text-lg px-8 py-6 border-2 border-primary/50 hover-elevate active-elevate-2 group"
              onClick={() => {
                playSound("click");
                const link = document.createElement("a");
                link.href = "/Resume - AJ_1763647096859.pdf";
                link.download = "Ayush_Khurana_Resume.pdf";
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
              }}
            >
              DOWNLOAD RESUME
              <Download className="ml-2 h-5 w-5 group-hover:translate-y-1 transition-transform" />
            </Button>
          </div>

          {/* Scroll indicator */}
          <div className="pt-16 animate-bounce">
            <div className="w-6 h-10 mx-auto border-2 border-primary/50 rounded-full p-1">
              <div className="w-1 h-3 bg-primary rounded-full mx-auto animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
