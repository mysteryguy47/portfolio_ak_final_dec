import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const trailsRef = useRef<HTMLDivElement[]>([]);
  const [isMagnetic, setIsMagnetic] = useState(false);
  
  useEffect(() => {
    const cursor = cursorRef.current;
    const cursorDot = cursorDotRef.current;
    if (!cursor || !cursorDot) return;

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let dotX = 0;
    let dotY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      const target = e.target as HTMLElement;
      const interactive = target.closest('button, a, [role="button"]');
      
      if (interactive) {
        setIsMagnetic(true);
        const rect = interactive.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const distX = mouseX - centerX;
        const distY = mouseY - centerY;
        const distance = Math.sqrt(distX * distX + distY * distY);
        
        if (distance < 80) {
          const pullStrength = 0.3;
          mouseX = mouseX - distX * pullStrength;
          mouseY = mouseY - distY * pullStrength;
        }
      } else {
        setIsMagnetic(false);
      }
    };

    const handleMouseEnter = () => {
      cursor.style.opacity = '1';
      cursorDot.style.opacity = '1';
    };

    const handleMouseLeave = () => {
      cursor.style.opacity = '0';
      cursorDot.style.opacity = '0';
    };

    let animationFrameId: number;
    const animate = () => {
      const ease = 0.15;
      const dotEase = 0.4;
      
      cursorX += (mouseX - cursorX) * ease;
      cursorY += (mouseY - cursorY) * ease;
      
      dotX += (mouseX - dotX) * dotEase;
      dotY += (mouseY - dotY) * dotEase;

      cursor.style.transform = `translate(${cursorX}px, ${cursorY}px)`;
      cursorDot.style.transform = `translate(${dotX}px, ${dotY}px)`;

      if (Math.random() > 0.95) {
        cursor.style.transform = `translate(${cursorX + (Math.random() - 0.5) * 4}px, ${cursorY + (Math.random() - 0.5) * 4}px)`;
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);
    animate();

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className="custom-cursor pointer-events-none fixed top-0 left-0 z-[9999] opacity-0 transition-opacity duration-200"
        style={{ willChange: 'transform' }}
      >
        <div 
          className={`w-8 h-8 border-2 rounded-full transition-all duration-200 ${
            isMagnetic 
              ? 'border-primary scale-150' 
              : 'border-primary/50 scale-100'
          }`}
          style={{ transform: 'translate(-50%, -50%)' }}
        />
      </div>
      
      <div
        ref={cursorDotRef}
        className="custom-cursor-dot pointer-events-none fixed top-0 left-0 z-[9999] opacity-0 transition-opacity duration-200"
        style={{ willChange: 'transform' }}
      >
        <div 
          className={`w-2 h-2 rounded-full transition-all duration-100 ${
            isMagnetic 
              ? 'bg-primary scale-150' 
              : 'bg-primary/80 scale-100'
          }`}
          style={{ transform: 'translate(-50%, -50%)' }}
        />
      </div>
    </>
  );
}
