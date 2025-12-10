import { Moon, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "./ThemeProvider";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={toggleTheme}
      className="hover-elevate active-elevate-2 border-primary/30 fixed top-6 right-6 z-50"
      data-testid="button-theme-toggle"
    >
      {theme === "dark" ? (
        <Sparkles className="h-5 w-5 text-primary" />
      ) : (
        <Moon className="h-5 w-5" />
      )}
    </Button>
  );
}
