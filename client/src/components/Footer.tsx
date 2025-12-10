import { Heart, Github, Linkedin, Mail, Download, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSoundEffects } from "@/hooks/useSoundEffects";

export default function Footer() {
  const { playSound } = useSoundEffects();

  const handleResumeDownload = () => {
    playSound("click");
    // Create a link element and trigger download
    const link = document.createElement("a");
    link.href = "/Resume - AJ_1763647096859.pdf";
    link.download = "Ayush_Khurana_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <footer className="border-t-2 border-primary/30 bg-card/50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="font-display font-black text-2xl text-primary mb-4">
              AYUSH KHURANA
            </h3>
            <p className="font-mono text-sm text-muted-foreground">
              AI-Focused Full Stack Developer
              <br />
              Building scalable, cloud-native systems with AI
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-brutalist font-bold text-sm text-foreground uppercase mb-4">
              Navigate
            </h4>
            <div className="space-y-2 font-mono text-sm">
              <a
                href="#manifesto"
                className="block text-muted-foreground hover:text-primary transition-colors"
                data-testid="link-footer-manifesto"
              >
                Manifesto
              </a>
              <a
                href="#projects"
                className="block text-muted-foreground hover:text-primary transition-colors"
                data-testid="link-footer-projects"
              >
                Projects
              </a>
              <a
                href="#experience"
                className="block text-muted-foreground hover:text-primary transition-colors"
                data-testid="link-footer-experience"
              >
                Experience
              </a>
              <a
                href="#skills"
                className="block text-muted-foreground hover:text-primary transition-colors"
                data-testid="link-footer-skills"
              >
                Skills
              </a>
              <a
                href="#contact"
                className="block text-muted-foreground hover:text-primary transition-colors"
                data-testid="link-footer-contact"
              >
                Contact
              </a>
            </div>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-brutalist font-bold text-sm text-foreground uppercase mb-4">
              Connect
            </h4>
            <div className="flex gap-3 mb-4">
              <Button
                variant="outline"
                size="icon"
                className="hover-elevate active-elevate-2 border-primary/30"
                asChild
                data-testid="button-footer-github"
              >
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="h-4 w-4" />
                </a>
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="hover-elevate active-elevate-2 border-primary/30"
                asChild
                data-testid="button-footer-linkedin"
              >
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="hover-elevate active-elevate-2 border-primary/30"
                asChild
                data-testid="button-footer-email"
              >
                <a href="mailto:contact@ayushkhurana.com">
                  <Mail className="h-4 w-4" />
                </a>
              </Button>
            </div>
            <p className="font-mono text-xs text-muted-foreground">
              Gurugram, Haryana, India
            </p>
          </div>
        </div>

        {/* Resume Download Section */}
        <div className="mb-8 text-center">
          <Button
            onClick={handleResumeDownload}
            className="group relative font-brutalist font-black text-lg px-8 py-6 bg-primary hover:bg-primary/90 hover-elevate active-elevate-2 border-2 border-primary overflow-hidden"
          >
            {/* Animated background */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            <span className="relative z-10 flex items-center gap-3">
              <FileText className="h-5 w-5 group-hover:rotate-12 transition-transform" />
              <span>DOWNLOAD MY RESUME</span>
              <Download className="h-5 w-5 group-hover:translate-y-1 transition-transform" />
            </span>
            
            {/* Glitch effect on hover */}
            <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity" />
          </Button>
          <p className="font-mono text-xs text-muted-foreground mt-3">
            Get the full technical breakdown • PDF format
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-primary/20">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-mono text-sm text-muted-foreground text-center sm:text-left">
              Designed with precision. Built with ambition. Powered by AI.
            </p>
            <p className="font-mono text-xs text-muted-foreground flex items-center gap-2">
              Crafted with{" "}
              <Heart className="h-3 w-3 text-primary fill-primary animate-pulse" />{" "}
              using React + TypeScript
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
