import { createContext, useContext, useRef, useState, useEffect } from "react";

type SoundType = "click" | "swipe" | "drop" | "hover";

interface SoundEffectsContextType {
  playSound: (type: SoundType) => void;
  isMuted: boolean;
  toggleMute: () => void;
}

const SoundEffectsContext = createContext<SoundEffectsContextType | undefined>(undefined);

export function SoundEffectsProvider({ children }: { children: React.ReactNode }) {
  const [isMuted, setIsMuted] = useState(() => {
    const stored = localStorage.getItem("sound-muted");
    return stored === "true";
  });
  
  const audioContextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    
    return () => {
      audioContextRef.current?.close();
    };
  }, []);

  const playSound = async (type: SoundType) => {
    if (isMuted || !audioContextRef.current) return;
    
    const ctx = audioContextRef.current;
    
    try {
      if (ctx.state === "suspended") {
        await ctx.resume();
      }
    } catch (error) {
      console.warn("Failed to resume audio context:", error);
      return;
    }
    
    const now = ctx.currentTime;
    
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    switch (type) {
      case "click":
        oscillator.frequency.setValueAtTime(800, now);
        oscillator.frequency.exponentialRampToValueAtTime(400, now + 0.05);
        gainNode.gain.setValueAtTime(0.15, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.05);
        oscillator.type = "square";
        oscillator.start(now);
        oscillator.stop(now + 0.05);
        break;
        
      case "hover":
        oscillator.frequency.setValueAtTime(600, now);
        gainNode.gain.setValueAtTime(0.08, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.03);
        oscillator.type = "sine";
        oscillator.start(now);
        oscillator.stop(now + 0.03);
        break;
        
      case "swipe":
        oscillator.frequency.setValueAtTime(300, now);
        oscillator.frequency.linearRampToValueAtTime(600, now + 0.15);
        gainNode.gain.setValueAtTime(0.12, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
        oscillator.type = "sawtooth";
        oscillator.start(now);
        oscillator.stop(now + 0.15);
        break;
        
      case "drop":
        oscillator.frequency.setValueAtTime(1200, now);
        oscillator.frequency.exponentialRampToValueAtTime(200, now + 0.3);
        gainNode.gain.setValueAtTime(0.18, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
        oscillator.type = "triangle";
        oscillator.start(now);
        oscillator.stop(now + 0.3);
        break;
    }
  };

  const toggleMute = () => {
    setIsMuted(prev => {
      const newValue = !prev;
      localStorage.setItem("sound-muted", String(newValue));
      return newValue;
    });
  };

  return (
    <SoundEffectsContext.Provider value={{ playSound, isMuted, toggleMute }}>
      {children}
    </SoundEffectsContext.Provider>
  );
}

export function useSoundEffects() {
  const context = useContext(SoundEffectsContext);
  if (!context) {
    throw new Error("useSoundEffects must be used within SoundEffectsProvider");
  }
  return context;
}
