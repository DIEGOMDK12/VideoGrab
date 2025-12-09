import { Copy, Settings, Download } from "lucide-react";
import { Card } from "@/components/ui/card";

const steps = [
  {
    number: "01",
    icon: Copy,
    title: "Cole a URL",
    description: "Copie o link do vídeo que deseja baixar do YouTube, Instagram ou TikTok.",
  },
  {
    number: "02",
    icon: Settings,
    title: "Processamos",
    description: "Nosso sistema processa o vídeo automaticamente e prepara para download.",
  },
  {
    number: "03",
    icon: Download,
    title: "Baixe o Vídeo",
    description: "Clique em baixar e salve o vídeo em MP4 direto no seu dispositivo.",
  },
];

export function HowItWorks() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center mb-12">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl" data-testid="text-how-title">
            Como Funciona
          </h2>
          <p className="text-muted-foreground">
            Três passos simples para baixar qualquer vídeo
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3 md:gap-8">
          {steps.map((step, index) => (
            <Card
              key={step.number}
              className="relative p-6 text-center"
              data-testid={`card-step-${index + 1}`}
            >
              <span className="absolute right-4 top-4 text-4xl font-bold text-muted/50">
                {step.number}
              </span>
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <step.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-semibold">{step.title}</h3>
              <p className="text-sm text-muted-foreground">{step.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
