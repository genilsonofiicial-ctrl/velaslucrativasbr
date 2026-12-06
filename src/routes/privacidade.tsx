import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/privacidade")({
  head: () => ({
    meta: [
      { title: "Política de Privacidade — Stúdio Velas Lucrativas" },
      { name: "description", content: "Como usamos seu e-mail e seus dados." },
      { property: "og:title", content: "Política de Privacidade — Stúdio Velas Lucrativas" },
      { property: "og:description", content: "Como usamos seu e-mail e seus dados." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <div className="mx-auto max-w-2xl space-y-3 px-4 py-10">
      <h1 className="text-3xl font-semibold text-primary">Política de Privacidade</h1>
      <p>Responsável pelo serviço: Velas Lucrativas.</p>
      <p>Usamos seu e-mail para entrar no app e enviar os packs que você pedir.</p>
      <p>Só enviamos novidades se você marcar essa opção, e você pode cancelar quando quiser.</p>
      <p>Não vendemos seu e-mail. Usamos prestadores de autenticação, hospedagem e envio de mensagens para operar o serviço. O Paddle processa cobranças e informações de pagamento.</p>
      <p>Para pedir acesso, correção ou exclusão dos seus dados, fale com <a className="underline" href="mailto:Contato@ideiaslucrativaslab.com.br">Contato@ideiaslucrativaslab.com.br</a>. Podemos conservar registros exigidos por lei ou necessários para segurança e obrigações de pagamento.</p>
      <p>Guardamos seus projetos, favoritas, preferências e registros de uso para oferecer o serviço e proteger sua conta. Novidades são opcionais e podem ser canceladas.</p>
    </div>
  ),
});
