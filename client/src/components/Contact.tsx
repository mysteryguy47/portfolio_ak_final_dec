import { useState, useEffect } from "react";
import { Terminal, Mail, MapPin } from "lucide-react";
import { useSoundEffects } from "@/hooks/useSoundEffects";

export default function Contact() {
  const [terminalLines, setTerminalLines] = useState<string[]>([
    "$ CONTACT_SYSTEM initialized...",
    "$ Ready to receive your message...",
    "$ Type your message below 👇",
  ]);
  const { playSound } = useSoundEffects();

  useEffect(() => {
    // Animate terminal lines appearing
    const lines = [
      "$ contact_system --init",
      "$ status: ONLINE",
      "$ awaiting_input: \"How can I help you?\"",
    ];
    
    setTerminalLines(lines);
  }, []);

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-background" id="contact">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="mb-20">
          <h2 className="font-brutalist font-black text-5xl sm:text-6xl md:text-7xl text-foreground uppercase mb-6 tracking-tighter">
            <span className="text-primary">//</span> CONTACT
          </h2>
          <p className="font-mono text-sm sm:text-base text-muted-foreground tracking-wide">
            Let's talk.
          </p>
        </div>

        {/* Terminal Output - Centered */}
        <div className="max-w-3xl mx-auto">
          <div className="border-2 border-primary/30 bg-card p-8 relative overflow-hidden">
            {/* Animated background grid */}
            <div className="absolute inset-0 opacity-5">
              <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="terminal-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#terminal-grid)" />
              </svg>
            </div>

            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-6 pb-4 border-b border-primary/20">
                <Terminal className="h-5 w-5 text-primary animate-pulse" />
                <span className="font-mono text-sm text-primary">TERMINAL OUTPUT</span>
                <div className="ml-auto flex gap-1">
                  <div className="w-2 h-2 rounded-full bg-red-500/50"></div>
                  <div className="w-2 h-2 rounded-full bg-yellow-500/50"></div>
                  <div className="w-2 h-2 rounded-full bg-green-500/50"></div>
                </div>
              </div>
              
              <div className="font-mono text-sm space-y-2 max-h-[500px] overflow-y-auto">
                {terminalLines.map((line, index) => (
                  <div 
                    key={index} 
                    className={`${line.startsWith('$') ? 'text-primary' : 'text-muted-foreground'} animate-fade-in`}
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    {line}
                  </div>
                ))}
                <div className="text-primary animate-pulse inline-block">_</div>
              </div>
            </div>

            {/* Corner accents */}
            <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-primary/50" />
            <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-primary/50" />
          </div>
        </div>
      </div>
    </section>
  );
}
