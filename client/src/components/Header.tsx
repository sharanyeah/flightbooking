import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plane, Moon, Sun, FileText } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";

interface HeaderProps {
  onThemeToggle?: () => void;
  isDark?: boolean;
}

export default function Header({ onThemeToggle, isDark = false }: HeaderProps) {
  const [theme, setTheme] = useState(isDark);
  const [, setLocation] = useLocation();

  const handleThemeToggle = () => {
    const newTheme = !theme;
    setTheme(newTheme);
    onThemeToggle?.();
    // Toggle dark class on document element
    document.documentElement.classList.toggle('dark', newTheme);
    console.log('Theme toggled:', newTheme ? 'dark' : 'light');
  };

  return (
    <header className="bg-gradient-to-r from-primary to-primary/90 text-primary-foreground shadow-lg" data-testid="header-main">
      <div className="container mx-auto px-6 py-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-primary-foreground/15 p-3 rounded-xl shadow-sm">
              <Plane className="w-10 h-10" />
            </div>
            <div>
              <h1 className="text-4xl font-bold tracking-tight mb-2" data-testid="text-app-title">
                Backpack Travel Platform
              </h1>
              <div className="flex items-center gap-3">
                <Badge variant="secondary" className="text-sm font-medium" data-testid="badge-powered-by">
                  Powered by Skyscanner's Design System
                </Badge>
                <Badge variant="outline" className="text-sm bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground">
                  Accessibility Enhanced
                </Badge>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setLocation('/docs')}
              className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/20"
              data-testid="button-docs"
            >
              <FileText className="w-4 h-4 mr-2" />
              Documentation
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              onClick={handleThemeToggle}
              className="text-primary-foreground hover:bg-primary-foreground/15 rounded-lg"
              data-testid="button-theme-toggle"
            >
              {theme ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>
          </div>
        </div>
        
        <div className="mt-6 max-w-4xl">
          <p className="text-primary-foreground/90 text-lg leading-relaxed" data-testid="text-subtitle">
            Professional travel booking platform designed for accessibility and inclusivity. 
            Experience seamless flight, hotel, and car rental booking with enhanced support 
            for users with special needs and visual impairments.
          </p>
        </div>
      </div>
    </header>
  );
}