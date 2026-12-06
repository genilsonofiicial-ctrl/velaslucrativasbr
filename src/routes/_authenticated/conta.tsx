import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/conta")({
  head: () => ({
    meta: [
      { title: "Minha Conta — Stúdio Velas Lucrativas" },
      { name: "description", content: "Seus dados e atalhos para projetos, favoritas e assinatura." },
      { property: "og:title", content: "Minha Conta — Stúdio Velas Lucrativas" },
      { property: "og:description", content: "Sua conta no estúdio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Account,
});

function Account() {
  const { user, signOut } = useAuth();
  const [senhaAtual, setSenhaAtual] = useState("");
  const [novaSenha, setNovaSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [salvando, setSalvando] = useState(false);
  const [enviandoLink, setEnviandoLink] = useState(false);

  async function onChangePassword(e: FormEvent) {
    e.preventDefault();
    if (novaSenha.length < 6) {
      toast.error("Use uma senha com pelo menos 6 caracteres.");
      return;
    }
    if (novaSenha !== confirmarSenha) {
      toast.error("As duas senhas novas precisam ser iguais.");
      return;
    }
    setSalvando(true);
    const { error } = await supabase.auth.updateUser({
      password: novaSenha,
      current_password: senhaAtual,
    } as { password: string; current_password: string });
    setSalvando(false);
    if (error) {
      const msg = error.message.toLowerCase();
      toast.error(
        msg.includes("current password") || msg.includes("invalid")
          ? "Senha atual incorreta. Se não lembrar, use o botão abaixo para receber um link por e-mail."
          : msg.includes("different from the old password") || msg.includes("same password")
            ? "Escolha uma senha diferente da atual."
            : "Não foi possível trocar a senha. Tente novamente.",
      );
      return;
    }
    setSenhaAtual("");
    setNovaSenha("");
    setConfirmarSenha("");
    toast.success("Senha atualizada com sucesso!");
  }

  async function onSendResetLink() {
    if (!user?.email) return;
    setEnviandoLink(true);
    const { error } = await supabase.auth.resetPasswordForEmail(user.email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    setEnviandoLink(false);
    if (error) {
      toast.error("Não foi possível enviar o link agora. Tente de novo em alguns minutos.");
      return;
    }
    toast.success("Enviamos um link de redefinição para o seu e-mail.");
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl text-primary">Minha Conta</h1>
      <p className="mt-4">{user?.email}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button asChild variant="gold">
          <Link to="/assinatura">Minha Assinatura</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/favoritas">Minhas Favoritas</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/minhas-velas">Meus Projetos</Link>
        </Button>
        <Button variant="ghost" onClick={signOut}>
          Sair
        </Button>
      </div>

      <section className="card-soft mt-10 max-w-md p-6">
        <h2 className="text-xl font-semibold text-primary">Trocar senha</h2>
        <form onSubmit={onChangePassword} className="mt-4 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="conta-senha-atual">Senha atual</Label>
            <Input
              id="conta-senha-atual"
              type="password"
              required
              autoComplete="current-password"
              value={senhaAtual}
              onChange={(e) => setSenhaAtual(e.target.value)}
              className="h-11 rounded-xl"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="conta-nova-senha">Nova senha</Label>
            <Input
              id="conta-nova-senha"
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
            <Label htmlFor="conta-confirmar-senha">Confirmar nova senha</Label>
            <Input
              id="conta-confirmar-senha"
              type="password"
              required
              minLength={6}
              autoComplete="new-password"
              value={confirmarSenha}
              onChange={(e) => setConfirmarSenha(e.target.value)}
              className="h-11 rounded-xl"
            />
          </div>
          <Button type="submit" variant="gold" className="w-full" disabled={salvando}>
            {salvando && <Loader2 className="animate-spin" />} Salvar nova senha
          </Button>
        </form>
        <p className="mt-4 text-xs text-muted-foreground">
          Entrou por link mágico ou não lembra a senha atual?{" "}
          <button
            type="button"
            className="font-semibold text-primary underline underline-offset-4"
            disabled={enviandoLink}
            onClick={onSendResetLink}
          >
            {enviandoLink ? "Enviando…" : "Receber link para redefinir por e-mail"}
          </button>
        </p>
      </section>
    </div>
  );
}
