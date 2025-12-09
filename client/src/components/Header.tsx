import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  const scrollToDownload = () => {
    document.getElementById("download-section")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-lg">
      <div className="container mx-auto flex h-16 items-center justify-between gap-4 px-4">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary">
            <Download className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold" data-testid="text-logo">
            VideoGrab
          </span>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button onClick={scrollToDownload} data-testid="button-try-now">
            Baixar Agora
          </Button>
        </div>
      </div>
    </header>
  );
}
