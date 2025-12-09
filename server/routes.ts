import type { Express } from "express";
import { createServer, type Server } from "http";
import { videoRequestSchema, type VideoInfo, type Platform } from "@shared/schema";

const detectPlatform = (url: string): Platform | null => {
  if (url.includes("youtube.com") || url.includes("youtu.be")) return "youtube";
  if (url.includes("instagram.com")) return "instagram";
  if (url.includes("tiktok.com") || url.includes("vm.tiktok")) return "tiktok";
  return null;
};

async function fetchVideoInfo(url: string, platform: Platform): Promise<VideoInfo | null> {
  const apiKey = process.env.RAPIDAPI_KEY;
  
  if (!apiKey) {
    console.log("RAPIDAPI_KEY not configured, using demo mode");
    return {
      title: platform === "youtube" 
        ? "Demo: Tutorial Completo 2024"
        : platform === "instagram"
        ? "Demo: Reel Instagram"
        : "Demo: TikTok Video",
      thumbnail: `https://picsum.photos/seed/${Date.now()}/640/360`,
      duration: platform === "youtube" ? "15:42" : "0:45",
      platform,
      downloadUrl: "DEMO_MODE",
      quality: "HD (Demo)",
    };
  }

  try {
    const response = await fetch(
      `https://social-media-video-downloader.p.rapidapi.com/smvd/get/all?url=${encodeURIComponent(url)}`,
      {
        method: "GET",
        headers: {
          "x-rapidapi-key": apiKey,
          "x-rapidapi-host": "social-media-video-downloader.p.rapidapi.com",
        },
      }
    );

    if (!response.ok) {
      console.error("API error:", response.status, response.statusText);
      return null;
    }

    const data = await response.json();
    
    if (!data.success || !data.links || data.links.length === 0) {
      console.error("No video links found in response");
      return null;
    }

    const videoLink = data.links.find((link: any) => 
      link.quality && link.link && (link.quality.includes("720") || link.quality.includes("HD") || link.quality.includes("mp4"))
    ) || data.links[0];

    return {
      title: data.title || "Video",
      thumbnail: data.picture || `https://picsum.photos/seed/${Date.now()}/640/360`,
      duration: data.duration || "0:00",
      platform,
      downloadUrl: videoLink.link,
      quality: videoLink.quality || "HD",
    };
  } catch (error) {
    console.error("Error fetching video info:", error);
    return null;
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.post("/api/video/info", async (req, res) => {
    try {
      const parsed = videoRequestSchema.safeParse(req.body);
      
      if (!parsed.success) {
        return res.status(400).json({ 
          error: "URL inválida", 
          details: parsed.error.errors 
        });
      }

      const { url } = parsed.data;
      const platform = detectPlatform(url);

      if (!platform) {
        return res.status(400).json({ 
          error: "Plataforma não suportada. Use YouTube, Instagram ou TikTok." 
        });
      }

      const videoInfo = await fetchVideoInfo(url, platform);

      if (!videoInfo) {
        return res.status(404).json({ 
          error: "Não foi possível obter informações do vídeo. Verifique se a URL é válida e o vídeo é público." 
        });
      }

      return res.json(videoInfo);
    } catch (error) {
      console.error("Error in /api/video/info:", error);
      return res.status(500).json({ 
        error: "Erro interno do servidor" 
      });
    }
  });

  app.post("/api/video/download", async (req, res) => {
    try {
      const parsed = videoRequestSchema.safeParse(req.body);
      
      if (!parsed.success) {
        return res.status(400).json({ 
          error: "URL inválida" 
        });
      }

      const { url } = parsed.data;
      const platform = detectPlatform(url);

      if (!platform) {
        return res.status(400).json({ 
          error: "Plataforma não suportada" 
        });
      }

      const videoInfo = await fetchVideoInfo(url, platform);

      if (!videoInfo || !videoInfo.downloadUrl) {
        return res.status(404).json({ 
          error: "Não foi possível obter o link de download" 
        });
      }

      return res.json({ 
        downloadUrl: videoInfo.downloadUrl,
        title: videoInfo.title,
        quality: videoInfo.quality
      });
    } catch (error) {
      console.error("Error in /api/video/download:", error);
      return res.status(500).json({ 
        error: "Erro interno do servidor" 
      });
    }
  });

  return httpServer;
}
