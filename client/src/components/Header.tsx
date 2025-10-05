import { useTheme } from "./ThemeProvider";
import { Moon, Sun, Scale } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="bg-gradient-to-r from-primary to-primary border-b-4 border-chart-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Scale className="h-8 w-8 text-chart-2 mr-3" data-testid="icon-logo" />
            <div>
              <h1 className="text-2xl font-bold text-primary-foreground" data-testid="text-app-title">
                SmritiSaar
              </h1>
              <p className="text-sm text-primary-foreground/90 mt-1" data-testid="text-tagline">
                ML-Driven Case Law Retrieval and Summarization
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleTheme}
            className="bg-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/30"
            data-testid="button-theme-toggle"
          >
            {theme === "light" ? (
              <>
                <Moon className="h-4 w-4 mr-2" />
                Dark
              </>
            ) : (
              <>
                <Sun className="h-4 w-4 mr-2" />
                Light
              </>
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}
