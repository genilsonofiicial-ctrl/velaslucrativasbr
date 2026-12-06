import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, KeyRound, Loader2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Redefinir senha — Stúdio Velas Lucrativas" },
      { name: "description", content: "Cadastre uma nova senha para acessar sua conta." },
      { property: "og:title", content: "Redefinir senha — Stúdio Velas Lucrativas" },
      { property: "og:description", content: "Cadastre uma nova senha para acessar sua conta." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ResetPasswordPage,
});

function hasRecoveryParams(): { recovery: boolean; linkError: string | null } {
  if (typeof window === "undefined") return { recovery: false, linkError: null };
  const hash = new URLSearchParams(window.location.hash.replace(/^#/, ""));
  const search = new URLSearchParams(window.location.search);
  const errorDesc = hash.get("error_description") ?? search.get("error_description");
  const errorCode = hash.get("error") ?? search.get("error");
  if (errorDesc || errorCode) {
    return { recovery: false, linkError: "Este link expirou ou já foi usado. Peça um novo link." };
  }
  const type = hash.get("type") ?? search.get("type");
  return { recovery: type === "recovery", linkError: null };
}

function ResetPasswordPage() {
  const { session, loading: authLoading, isRecovery, clearRecovery } = useAuth();
  const [estado, setEstado] = useState<"carregando" | "pronto" | "invalido" | "concluido">("carregando");
  const [erroLink, setErroLink] = useState<string | null>(null);
  const [novaSenha, setNovaSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    const { recovery, linkError } = hasRecoveryParams();
    if (linkError) {
      setErroLink(linkError);
      setEstado("invalido");
      return;
    }
    if (recovery || isRecovery) {
      setEstado("pronto");
      return;
    }
    const { data: sub } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") setEstado("pronto");
    });
    if (!authLoading) {
      setEstado("invalido");
    }
    return () => sub.subscription.unsubscribe();
  }, [authLoading, isRecovery]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (novaSenha.length < 6) {
      toast.error("Use uma senha com pelo menos 6 caracteres.");
      return;
    }
    if (novaSenha !== confirmarSenha) {
      toast.error("As duas senhas precisam ser iguais.");
      return;
    }
    setSalvando(true);
    const { error } = await supabase.auth.updateUser({ password: novaSenha });
    setSalvando(false);
    if (error) {
      const msg = error.message.toLowerCase();
      toast.error(
        msg.includes("different from the old password") || msg.includes("same password")
          ? "Escolha uma senha diferente da anterior."
          : msg.includes("password")
            ? "Use uma senha com pelo menos 6 caracteres."
            : "Não foi possível atualizar a senha. Peça um novo link e tente de novo.",
      );
      return;
    }
    clearRecovery();
    toast.success("Senha atualizada com sucesso!");
    setEstado("concluido");
  }

  return (
    <div className="mx-auto max-w-md px-4 py-10 md:py-16">
      <div className="text-center">
        <p className="ornament text-xs font-semibold uppercase tracking-[0.2em] text-gold">
          Recuperação de acesso
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-primary">Nova senha</h1>
      </div>

      <div className="card-soft mt-8 p-6">
        {estado === "carregando" && (
          <div className="flex flex-col items-center py-8 text-center text-muted-foreground">
            <Loader2 className="size-8 animate-spin text-gold" />
            <p className="mt-3 text-sm">Verificando seu link…</p>
          </div>
        )}

        {estado === "invalido" && (
          <div className="py-4 text-center">
            <KeyRound className="mx-auto size-10 text-gold" />
            <p className="mt-3 font-semibold text-primary">Link inválido ou expirado</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {erroLink ?? "Abra o link enviado para o seu e-mail ou solicite uma nova redefinição de senha."}
            </p>
            <Button asChild variant="gold" size="lg" className="mt-6 w-full">
              <Link to="/entrar">Pedir novo link</Link>
            </Button>
          </div>
        )}

        {estado === "pronto" && (
          <form onSubmit={onSubmit} className="space-y-4">
            {!session && (
              <p className="text-center text-xs text-muted-foreground">
                Aguarde um instante enquanto validamos seu acesso…
              </p>
            )}
            <div className="space-y-2">
              <Label htmlFor="nova-senha">Nova senha</Label>
              <Input
                id="nova-senha"
                type="password"
                required
                minLength={6}
                autoComplete="new-password"
                placeholder="Pelo menos 6 caracteres"
                value={novaSenha}
                onChange={(e) => setNovaSenha(e.target.value)}
                className="h-11 rounded-xl"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmar-senha">Confirmar nova senha</Label>
              <Input
                id="confirmar-senha"
                type="password"
                required
                minLength={6}
                autoComplete="new-password"
                placeholder="Digite a senha novamente"
                value={confirmarSenha}
                onChange={(e) => setConfirmarSenha(e.target.value)}
                className="h-11 rounded-xl"
              />
            </div>
            <Button type="submit" variant="gold" size="lg" className="w-full" disabled={salvando || !session}>
              {salvando && <Loader2 className="animate-spin" />} Salvar nova senha
            </Button>
          </form>
        )}

        {estado === "concluido" && (
          <div className="py-4 text-center">
            <CheckCircle2 className="mx-auto size-10 text-gold" />
            <p className="mt-3 font-semibold text-primary">Senha alterada!</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Sua nova senha já está ativa e você já está conectada.
            </p>
            <div className="mt-6 flex flex-col gap-2">
              <Button asChild variant="gold" size="lg" className="w-full">
                <Link to="/estudio">Ir para o estúdio</Link>
              </Button>
              <Button asChild variant="outline" className="w-full">
                <Link to="/minhas-velas">Ver minhas velas</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}