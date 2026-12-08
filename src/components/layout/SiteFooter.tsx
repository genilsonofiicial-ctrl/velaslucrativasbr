import { SUBSCRIPTION_SALES_OPEN } from '@/lib/sales';
import { Link } from "@tanstack/react-router";
import { Info } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
        <p className="flex items-start gap-2">
          <Info className="mt-0.5 size-4 shrink-0 text-gold" />
          <span>
            Ferramenta de apoio. Os resultados dependem da sua impressora, do papel e da vela. Faça
            sempre um teste antes de produzir em quantidade.
          </span>
        </p>
        <div className="min-w-0 space-y-2 md:max-w-sm"><p className="font-display text-primary">Stúdio Velas Lucrativas</p><nav className="flex flex-wrap gap-3 text-sm [&_a]:underline [&_a]:underline-offset-4" aria-label="Informações legais">{SUBSCRIPTION_SALES_OPEN && <Link to="/planos">Planos</Link>}<Link to="/termos-de-servico">Termos de Serviço</Link><Link to="/privacidade">Privacidade</Link><Link to="/politica-de-privacidade">Política de Privacidade</Link><Link to="/politica-de-reembolso">Política de Reembolso</Link><a href="mailto:Contato@ideiaslucrativaslab.com.br">Contato</a></nav></div>
      </div>
    </footer>
  );
}
