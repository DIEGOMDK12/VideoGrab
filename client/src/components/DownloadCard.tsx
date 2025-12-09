import { useState } from "react";
import { Download, Loader2, CheckCircle, AlertCircle, Link2 } from "lucide-react";
import { SiYoutube, SiInstagram, SiTiktok } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { apiRequest } from "@/lib/queryClient";
import type { VideoInfo, Platform } from "@shared/schema";

type Status = "idle" | "validating" | "fetching" | "ready" | "downloading" | "complete" | "error";

const detectPlatform = (url: string): Platform | null => {
  if (url.includes("youtube.com") || url.includes("youtu.be")) return "youtube";
  if (url.includes("instagram.com")) return "instagram";
  if (url.includes("tiktok.com") || url.includes("vm.tiktok")) return "tiktok";
  return null;
};

const PlatformIcon = ({ platform }: { platform: Platform | null }) => {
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
  const [platform, setPlatform] = useState<Platform | null>(null);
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

  const fetchVideoInfo = async () => {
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

    try {
      setStatus("fetching");
      const response = await apiRequest("POST", "/api/video/info", { url });
      const data: VideoInfo = await response.json();
      
      setVideoInfo(data);
      setStatus("ready");
    } catch (err: any) {
      console.error("Error fetching video info:", err);
      const errorMessage = err?.message || "Erro ao buscar informações do vídeo";
      setError(errorMessage);
      setStatus("error");
    }
  };

  const startDownload = async () => {
    if (!videoInfo) return;
    
    setStatus("downloading");
    
    try {
      const response = await apiRequest("POST", "/api/video/download", { url });
      const data = await response.json();
      
      if (data.downloadUrl) {
        for (let i = 0; i <= 100; i += 10) {
          setProgress(i);
          await new Promise((r) => setTimeout(r, 100));
        }
        
        setStatus("complete");
        
        if (data.downloadUrl !== "DEMO_MODE") {
          const link = document.createElement("a");
          link.href = data.downloadUrl;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.download = `${videoInfo.title || "video"}.mp4`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        }
      } else {
        setError("Link de download não disponível. O vídeo pode ser privado ou restrito.");
        setStatus("error");
      }
    } catch (err: any) {
      console.error("Error downloading:", err);
      setError("Erro ao iniciar download");
      setStatus("error");
    }
  };

  const resetDownload = () => {
    setUrl("");
    setPlatform(null);
    setStatus("idle");
    setProgress(0);
    setVideoInfo(null);
    setError("");
  };

  const isProcessing = status === "validating" || status === "fetching" || status === "downloading";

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
            disabled={isProcessing}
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

        {videoInfo && (status === "ready" || status === "downloading" || status === "complete") && (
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
                <Badge variant="outline">{videoInfo.quality}</Badge>
              </div>
            </div>
          </div>
        )}

        {status === "downloading" && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Preparando download...</span>
              <span className="font-medium">{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        )}

        <div className="flex flex-col gap-3 sm:flex-row">
          {status === "complete" ? (
            <>
              {videoInfo?.downloadUrl === "DEMO_MODE" ? (
                <div className="flex-1 flex flex-col items-center gap-2 p-4 rounded-md bg-muted/50">
                  <CheckCircle className="h-8 w-8 text-green-500" />
                  <p className="text-center text-sm text-muted-foreground">
                    Modo Demonstração - Configure a API para downloads reais
                  </p>
                </div>
              ) : (
                <Button 
                  className="flex-1 h-14 text-base gap-2" 
                  onClick={() => videoInfo?.downloadUrl && window.open(videoInfo.downloadUrl, "_blank")}
                  data-testid="button-download-file"
                >
                  <Download className="h-5 w-5" />
                  Abrir Download
                </Button>
              )}
              <Button
                variant="outline"
                className="h-14 text-base"
                onClick={resetDownload}
                data-testid="button-new-download"
              >
                Novo Download
              </Button>
            </>
          ) : status === "ready" ? (
            <>
              <Button
                className="flex-1 h-14 text-base gap-2"
                onClick={startDownload}
                data-testid="button-start-download"
              >
                <Download className="h-5 w-5" />
                Baixar Vídeo
              </Button>
              <Button
                variant="outline"
                className="h-14 text-base"
                onClick={resetDownload}
                data-testid="button-cancel"
              >
                Cancelar
              </Button>
            </>
          ) : (
            <Button
              className="h-14 w-full text-base gap-2"
              onClick={fetchVideoInfo}
              disabled={isProcessing}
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
                  Buscar Vídeo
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
