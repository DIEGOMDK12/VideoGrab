import { useState } from "react";
import { Download, Loader2, CheckCircle, AlertCircle, Link2 } from "lucide-react";
import { SiYoutube, SiInstagram, SiTiktok } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

type Platform = "youtube" | "instagram" | "tiktok" | null;
type Status = "idle" | "validating" | "fetching" | "downloading" | "complete" | "error";

interface VideoInfo {
  title: string;
  thumbnail: string;
  duration: string;
  platform: Platform;
}

const detectPlatform = (url: string): Platform => {
  if (url.includes("youtube.com") || url.includes("youtu.be")) return "youtube";
  if (url.includes("instagram.com")) return "instagram";
  if (url.includes("tiktok.com") || url.includes("tiktok")) return "tiktok";
  return null;
};

const PlatformIcon = ({ platform }: { platform: Platform }) => {
  const iconClass = "h-5 w-5";
  switch (platform) {
    case "youtube":
      return <SiYoutube className={`${iconClass} text-red-500`} />;
    case "instagram":
      return <SiInstagram className={`${iconClass} text-pink-500`} />;
    case "tiktok":
      return <SiTiktok className={iconClass} />;
    default:
      return <Link2 className={`${iconClass} text-muted-foreground`} />;
  }
};

export function DownloadCard() {
  const [url, setUrl] = useState("");
  const [platform, setPlatform] = useState<Platform>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [progress, setProgress] = useState(0);
  const [videoInfo, setVideoInfo] = useState<VideoInfo | null>(null);
  const [error, setError] = useState("");

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newUrl = e.target.value;
    setUrl(newUrl);
    setPlatform(detectPlatform(newUrl));
    setError("");
    if (status === "error") setStatus("idle");
  };

  const simulateDownload = async () => {
    if (!url.trim()) {
      setError("Por favor, cole uma URL de vídeo");
      return;
    }

    const detectedPlatform = detectPlatform(url);
    if (!detectedPlatform) {
      setError("URL não suportada. Use YouTube, Instagram ou TikTok");
      setStatus("error");
      return;
    }

    setStatus("validating");
    setError("");

    // todo: remove mock functionality - simulate validation
    await new Promise((r) => setTimeout(r, 800));

    setStatus("fetching");
    // todo: remove mock functionality - simulate fetching video info
    await new Promise((r) => setTimeout(r, 1200));

    // todo: remove mock functionality - mock video info
    setVideoInfo({
      title: detectedPlatform === "youtube" 
        ? "Como Criar Sites Profissionais - Tutorial Completo 2024"
        : detectedPlatform === "instagram"
        ? "Reel Viral - Dicas de Produtividade"
        : "TikTok Trend - Dance Challenge",
      thumbnail: `https://picsum.photos/seed/${Date.now()}/640/360`,
      duration: detectedPlatform === "youtube" ? "15:42" : "0:45",
      platform: detectedPlatform,
    });

    setStatus("downloading");

    // todo: remove mock functionality - simulate download progress
    for (let i = 0; i <= 100; i += 5) {
      setProgress(i);
      await new Promise((r) => setTimeout(r, 100));
    }

    setStatus("complete");
  };

  const resetDownload = () => {
    setUrl("");
    setPlatform(null);
    setStatus("idle");
    setProgress(0);
    setVideoInfo(null);
    setError("");
  };

  return (
    <Card className="mx-auto w-full max-w-3xl p-6 md:p-8">
      <div className="space-y-6">
        <div className="relative">
          <div className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2">
            <PlatformIcon platform={platform} />
          </div>
          <Input
            type="url"
            placeholder="Cole a URL do vídeo (YouTube, Instagram ou TikTok)..."
            value={url}
            onChange={handleUrlChange}
            disabled={status !== "idle" && status !== "error"}
            className="h-14 pl-12 pr-4 font-mono text-base"
            data-testid="input-url"
          />
          {platform && status === "idle" && (
            <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2">
              <CheckCircle className="h-5 w-5 text-green-500" />
            </div>
          )}
        </div>

        {error && (
          <div className="flex items-center gap-2 text-destructive">
            <AlertCircle className="h-4 w-4" />
            <span className="text-sm">{error}</span>
          </div>
        )}

        {videoInfo && status !== "idle" && (
          <div className="flex flex-col gap-4 rounded-md border border-border bg-muted/30 p-4 sm:flex-row">
            <div className="aspect-video w-full overflow-hidden rounded-md sm:w-48">
              <img
                src={videoInfo.thumbnail}
                alt="Video thumbnail"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col justify-center gap-2">
              <h3 className="line-clamp-2 font-semibold" data-testid="text-video-title">
                {videoInfo.title}
              </h3>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary" className="gap-1">
                  <PlatformIcon platform={videoInfo.platform} />
                  <span className="capitalize">{videoInfo.platform}</span>
                </Badge>
                <Badge variant="outline">{videoInfo.duration}</Badge>
                <Badge variant="outline">MP4</Badge>
              </div>
            </div>
          </div>
        )}

        {(status === "downloading" || status === "complete") && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                {status === "complete" ? "Download concluído!" : "Baixando..."}
              </span>
              <span className="font-medium">{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        )}

        <div className="flex flex-col gap-3 sm:flex-row">
          {status === "complete" ? (
            <>
              <Button className="flex-1 h-14 text-base gap-2" data-testid="button-download-file">
                <Download className="h-5 w-5" />
                Salvar Arquivo
              </Button>
              <Button
                variant="outline"
                className="h-14 text-base"
                onClick={resetDownload}
                data-testid="button-new-download"
              >
                Novo Download
              </Button>
            </>
          ) : (
            <Button
              className="h-14 w-full text-base gap-2"
              onClick={simulateDownload}
              disabled={status !== "idle" && status !== "error"}
              data-testid="button-download"
            >
              {status === "validating" && (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Validando URL...
                </>
              )}
              {status === "fetching" && (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Buscando vídeo...
                </>
              )}
              {status === "downloading" && (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Baixando...
                </>
              )}
              {(status === "idle" || status === "error") && (
                <>
                  <Download className="h-5 w-5" />
                  Baixar Vídeo
                </>
              )}
            </Button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <CheckCircle className="h-4 w-4 text-green-500" />
            100% Grátis
          </span>
          <span className="flex items-center gap-1">
            <CheckCircle className="h-4 w-4 text-green-500" />
            Sem Registro
          </span>
          <span className="flex items-center gap-1">
            <CheckCircle className="h-4 w-4 text-green-500" />
            Alta Qualidade
          </span>
        </div>
      </div>
    </Card>
  );
}
