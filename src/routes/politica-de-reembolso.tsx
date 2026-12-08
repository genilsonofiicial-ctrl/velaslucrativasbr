import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/politica-de-reembolso")({
  head: () => ({
    meta: [
      { title: "Política de Reembolso — Ideias Lucrativas" },
      { name: "description", content: "Cancelamento, renovação, direito de arrependimento e pedidos de reembolso do Velas Lucrativas." },
      { property: "og:title", content: "Política de Reembolso — Ideias Lucrativas" },
      { property: "og:description", content: "Como solicitar reembolso e tratar cobranças duplicadas ou indevidas nas assinaturas." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://velaslucrativasbr.lovable.app/politica-de-reembolso" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://velaslucrativasbr.lovable.app/politica-de-reembolso" }],
  }),
  component: RefundPolicy,
});

function RefundPolicy() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 text-base leading-relaxed text-foreground sm:px-6 sm:py-14 [&_a]:break-words [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-primary [&_p]:mt-4 [&_section]:mt-8 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
      <header className="border-b border-border pb-6">
        <h1 className="font-display text-3xl font-semibold leading-tight text-primary sm:text-4xl">Política de Reembolso — Ideias Lucrativas</h1>
        <p><strong>Última atualização: <time dateTime="2026-12-08">8 de dezembro de 2026</time></strong></p>
      </header>
      <p>Esta Política de Reembolso estabelece as condições para cancelamentos e solicitações de reembolso dos serviços oferecidos pela plataforma Ideias Lucrativas, incluindo o Stúdio Velas Lucrativas.</p>
      <p>Ao contratar um plano pago, o usuário declara estar ciente das condições descritas abaixo, sem prejuízo dos direitos garantidos pela legislação brasileira.</p>
      <section>
        <h2>1. Planos disponíveis</h2>
        <p>A plataforma oferece as seguintes modalidades:</p>
        <ul>
          <li>Plano Gratuito: acesso gratuito com limite de 15 exportações por conta. Não há cobrança ou renovação automática.</li>
          <li>Plano Mensal: R$ 19,90 por mês, com cobrança recorrente.</li>
          <li>Plano Anual: R$ 199,00 por ano, com cobrança antecipada referente ao período de 12 meses.</li>
        </ul>
        <p>Os planos pagos oferecem acesso aos recursos e funcionalidades descritos na página de preços da plataforma.</p>
      </section>
      <section>
        <h2>2. Direito de arrependimento</h2>
        <p>Conforme o artigo 49 do Código de Defesa do Consumidor, nas contratações realizadas fora do estabelecimento comercial, o consumidor pode exercer seu direito de arrependimento no prazo de até 7 (sete) dias corridos, contados da contratação ou do recebimento do serviço, conforme aplicável.</p>
        <p>Quando o direito de arrependimento for exercido dentro do prazo legal, o consumidor terá direito à restituição dos valores pagos, observadas as disposições legais aplicáveis.</p>
        <p>A solicitação pode ser realizada pelo e-mail:</p>
        <p><a href="mailto:Ideiaslucrativaslab@hotmail.com">Ideiaslucrativaslab@hotmail.com</a></p>
        <p>Recomendamos informar o e-mail utilizado na conta, o plano contratado e os dados da cobrança para facilitar a identificação da solicitação.</p>
      </section>
      <section>
        <h2>3. Solicitações após o prazo de arrependimento</h2>
        <p>Após o prazo legal de arrependimento, o cancelamento da assinatura não implica, por si só, reembolso automático dos valores já pagos.</p>
        <p>Entretanto, isso não elimina os direitos do consumidor previstos na legislação, especialmente em situações de cobrança indevida, cobrança duplicada, falha na prestação do serviço ou outras hipóteses em que a restituição seja legalmente devida.</p>
        <p>Cada solicitação será analisada de acordo com as circunstâncias do caso e a legislação aplicável.</p>
      </section>
      <section>
        <h2>4. Cancelamento de assinaturas</h2>
        <p>Os planos mensal e anual possuem renovação automática, conforme as condições apresentadas no momento da contratação.</p>
        <p>O usuário pode solicitar o cancelamento da renovação para evitar novas cobranças.</p>
        <p>O cancelamento interrompe as próximas renovações, mas não significa necessariamente a devolução dos valores já pagos.</p>
        <p>Quando aplicável, o acesso aos recursos do plano continuará disponível até o encerramento do período já contratado, salvo situações específicas previstas em lei ou relacionadas à prestação do serviço.</p>
      </section>
      <section>
        <h2>5. Cobranças duplicadas ou indevidas</h2>
        <p>Caso o usuário identifique uma cobrança duplicada, valor incorreto ou qualquer cobrança que não reconheça, deverá entrar em contato pelo e-mail:</p>
        <p><a href="mailto:Ideiaslucrativaslab@hotmail.com">Ideiaslucrativaslab@hotmail.com</a></p>
        <p>A equipe analisará a situação e, quando confirmada uma cobrança indevida, providenciará as medidas cabíveis para correção e eventual restituição.</p>
      </section>
      <section>
        <h2>6. Processamento dos pagamentos e reembolsos</h2>
        <p>Os pagamentos dos planos podem ser processados por provedores de pagamento integrados à plataforma.</p>
        <p>Quando a transação for processada pela Paddle, o procedimento de reembolso poderá depender dos mecanismos operacionais desse provedor.</p>
        <p>O prazo para o valor aparecer novamente na conta ou no meio de pagamento do consumidor pode variar conforme o método utilizado, a instituição financeira e o processador responsável.</p>
        <p>A plataforma não estabelece um prazo fixo de compensação que dependa de terceiros.</p>
      </section>
      <section>
        <h2>7. Como solicitar um reembolso</h2>
        <p>Para solicitar um reembolso ou esclarecer uma cobrança, envie um e-mail para:</p>
        <p><a href="mailto:Ideiaslucrativaslab@hotmail.com">Ideiaslucrativaslab@hotmail.com</a></p>
        <p>Inclua, preferencialmente:</p>
        <ul>
          <li>Nome ou identificação da conta.</li>
          <li>E-mail cadastrado na plataforma.</li>
          <li>Plano contratado.</li>
          <li>Data e valor da cobrança.</li>
          <li>Motivo da solicitação.</li>
        </ul>
        <p>A equipe poderá solicitar informações adicionais estritamente necessárias para localizar e analisar a transação.</p>
      </section>
      <section>
        <h2>8. Disposições finais</h2>
        <p>Esta política deve ser interpretada em conjunto com os Termos de Serviço da plataforma e com a legislação brasileira de proteção ao consumidor.</p>
        <p>Nenhuma disposição deste documento tem como objetivo restringir ou eliminar direitos garantidos por lei.</p>
        <p>A Ideias Lucrativas poderá atualizar esta política quando necessário, mantendo a versão vigente disponível em sua plataforma.</p>
        <p>Contato: Ideias Lucrativas</p>
        <p>E-mail: <a href="mailto:Ideiaslucrativaslab@hotmail.com">Ideiaslucrativaslab@hotmail.com</a></p>
      </section>
      <aside className="mt-10 border-t border-border pt-6 text-sm text-muted-foreground" aria-labelledby="paddle-reembolsos">
        <h2 id="paddle-reembolsos">Referência complementar para compras pela Paddle</h2>
        <p>As compras pelo checkout integrado são realizadas por meio da nossa revendedora online Paddle.com, que atua como Merchant of Record dessas compras e oferece atendimento relacionado à compra e aos reembolsos.</p>
        <p>Para compras processadas pela Paddle, consulte também sua <a href="https://www.paddle.com/legal/refund-policy">Política de Reembolso</a> e os <a href="https://www.paddle.com/legal/checkout-buyer-terms">Termos do Comprador</a>, incluindo as condições e os prazos aplicáveis, sem reduzir os direitos obrigatórios previstos na legislação brasileira. Você também pode solicitar atendimento em <a href="https://paddle.net">paddle.net</a>.</p>
      </aside>
    </article>
  );
}