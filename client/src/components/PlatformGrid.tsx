import { SiYoutube, SiInstagram, SiTiktok } from "react-icons/si";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const platforms = [
  {
    name: "YouTube",
    icon: SiYoutube,
    color: "text-red-500",
    formats: ["MP4", "WEBM"],
    quality: ["720p", "1080p", "4K"],
  },
  {
    name: "Instagram",
    icon: SiInstagram,
    color: "text-pink-500",
    formats: ["MP4"],
    quality: ["HD"],
  },
  {
    name: "TikTok",
    icon: SiTiktok,
    color: "text-foreground",
    formats: ["MP4"],
    quality: ["HD", "Sem Marca"],
  },
];

export function PlatformGrid() {
  return (
    <section className="bg-muted/30 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center mb-12">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl" data-testid="text-platforms-title">
            Plataformas Suportadas
          </h2>
          <p className="text-muted-foreground">
            Baixe vídeos das principais redes sociais
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {platforms.map((platform) => (
            <Card
              key={platform.name}
              className="p-6 text-center hover-elevate"
              data-testid={`card-platform-${platform.name.toLowerCase()}`}
            >
              <platform.icon className={`mx-auto mb-4 h-12 w-12 ${platform.color}`} />
              <h3 className="mb-3 text-xl font-semibold">{platform.name}</h3>
              
              <div className="mb-3 flex flex-wrap justify-center gap-2">
                {platform.formats.map((format) => (
                  <Badge key={format} variant="secondary">
                    {format}
                  </Badge>
                ))}
              </div>
              
              <div className="flex flex-wrap justify-center gap-2">
                {platform.quality.map((q) => (
                  <Badge key={q} variant="outline">
                    {q}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
