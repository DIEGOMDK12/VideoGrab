import { Download, Shield, Lock } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary">
                <Download className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">VideoGrab</span>
            </div>
            <p className="mb-4 max-w-md text-sm text-muted-foreground">
              Baixe vídeos do YouTube, Instagram e TikTok de forma rápida, segura e gratuita.
              Sem anúncios invasivos, sem registro necessário.
            </p>
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground" data-testid="link-privacy">
                Política de Privacidade
              </a>
              <a href="#" className="hover:text-foreground" data-testid="link-terms">
                Termos de Uso
              </a>
              <a href="#" className="hover:text-foreground" data-testid="link-contact">
                Contato
              </a>
            </div>
          </div>

          <div className="md:text-right">
            <h4 className="mb-4 font-semibold">Compromisso com Você</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2 md:justify-end">
                <Shield className="h-4 w-4 text-green-500" />
                <span className="text-sm text-muted-foreground">
                  Seguro e livre de malware
                </span>
              </div>
              <div className="flex items-center gap-2 md:justify-end">
                <Lock className="h-4 w-4 text-green-500" />
                <span className="text-sm text-muted-foreground">
                  Seus dados nunca são armazenados
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-8">
          <div className="text-center text-xs text-muted-foreground">
            <p className="mb-2" data-testid="text-disclaimer">
              Este serviço é destinado apenas para download de conteúdo público e de uso pessoal.
              Respeite os direitos autorais e os termos de serviço de cada plataforma.
            </p>
            <p data-testid="text-copyright">
              &copy; {new Date().getFullYear()} VideoGrab. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
