import { SUBSCRIPTION_SALES_OPEN } from '@/lib/sales';
import { useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { Crown } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { useAuth } from "@/hooks/useAuth";
import { track } from "@/lib/analytics";
import { FREE_PRINT_EXPORTS } from "@/lib/billing";

export type PaywallReason = "premium" | "limit";

export function PaywallDialog({ reason, onClose }: { reason: PaywallReason | null; onClose: () => void }) {
  const { user } = useAuth();

  useEffect(() => {
    if (reason) track("paywall_seen", { reason });
  }, [reason]);

  return (
    <Dialog open={!!reason} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="rounded-3xl sm:max-w-md">
        <DialogHeader>
          <div className="mx-auto mb-2 flex size-14 items-center justify-center rounded-full bg-gradient-gold text-gold-foreground">
            <Crown className="size-7" />
          </div>
          <DialogTitle className="text-center font-display text-2xl text-primary">
            {reason === "premium" ? "Este modelo é do plano Pro" : `Você usou suas ${FREE_PRINT_EXPORTS} exportações gratuitas`}
          </DialogTitle>
          <DialogDescription className="text-center">
            {reason === "premium"
              ? "Você pode testar à vontade. Para baixar modelos Pro, é preciso o plano Pro."
              : `O plano gratuito inclui ${FREE_PRINT_EXPORTS} exportações por conta. Com o Pro, você exporta sem limite.`}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-2">
          {SUBSCRIPTION_SALES_OPEN ? <Button asChild variant="gold" size="lg" className="w-full"><Link to="/planos">Ver mensal e anual</Link></Button> : <p className="text-center text-sm text-muted-foreground">Os planos pagos estão temporariamente indisponíveis.</p>}
          {!user && (
            <Button asChild variant="outline" size="lg" className="w-full">
              <Link to="/entrar" search={{ redirect: "/estudio" }}>
                Já tenho conta — entrar
              </Link>
            </Button>
          )}
          <Button variant="ghost" className="w-full" onClick={onClose}>
            Agora não
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
