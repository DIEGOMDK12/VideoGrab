import { DownloadCard } from "./DownloadCard";

export function HeroSection() {
  return (
    <section
      id="download-section"
      className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/10 py-16 md:py-24"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
      
      <div className="container relative mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center mb-8 md:mb-12">
          <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl" data-testid="text-hero-title">
            Baixe Vídeos de
            <span className="bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
              {" "}Qualquer Lugar
            </span>
          </h1>
          <p className="text-lg text-muted-foreground md:text-xl" data-testid="text-hero-subtitle">
            YouTube, Instagram, TikTok - Cole a URL e baixe em segundos.
            <br className="hidden sm:block" />
            Rápido, grátis e sem complicações.
          </p>
        </div>

        <DownloadCard />
      </div>
    </section>
  );
}
