import { Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSoundEffects } from "@/hooks/useSoundEffects";

export default function SoundToggle() {
  const { isMuted, toggleMute, playSound } = useSoundEffects();

  const handleToggle = () => {
    if (isMuted) {
      toggleMute();
      setTimeout(() => playSound("click"), 100);
    } else {
      toggleMute();
    }
  };

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={handleToggle}
      className="hover-elevate active-elevate-2 border-primary/30 fixed top-6 right-20 z-50"
      data-testid="button-sound-toggle"
    >
      {isMuted ? (
        <VolumeX className="h-5 w-5" />
      ) : (
        <Volume2 className="h-5 w-5 text-primary" />
      )}
    </Button>
  );
}
