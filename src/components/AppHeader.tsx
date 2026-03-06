import { Brain } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";

export function AppHeader() {
  return (
    <header className="h-16 border-b border-border/50 flex items-center px-4 gap-4 glass-card rounded-none border-t-0 border-x-0">
      <SidebarTrigger className="text-muted-foreground hover:text-foreground" />
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg gradient-accent flex items-center justify-center animate-pulse-glow">
          <Brain className="w-4 h-4 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-sm font-semibold text-foreground">AI Masked Face Reconstruction System</h1>
          <p className="text-xs text-muted-foreground">GAN + ArcFace Identity Preservation</p>
        </div>
      </div>
    </header>
  );
}
