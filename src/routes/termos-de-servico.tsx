import { createFileRoute } from "@tanstack/react-router";

const title = "Termos de Serviço — Velas Lucrativas";
const description = "Termos de Serviço do Velas Lucrativas: acesso, contas, assinaturas, pagamentos, cancelamentos e utilização da plataforma.";
const url = "https://velaslucrativasbr.lovable.app/termos-de-servico";

export const Route = createFileRoute("/termos-de-servico")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: url }],
  }),
  component: TermsOfService,
});

function TermsOfService() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 text-base leading-relaxed text-foreground sm:px-6 sm:py-14 [&_a]:break-words [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-primary [&_li]:pl-1 [&_p]:mt-4 [&_section]:mt-8 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
      <header className="border-b border-border pb-6">
        <h1 className="font-display text-3xl font-semibold leading-tight text-primary sm:text-4xl">Termos de Serviço — Velas Lucrativas</h1>
        <p><strong>Última atualização: <time dateTime="2026-12-08">8 de dezembro de 2026</time></strong></p>
      </header>

      <p>Bem-vindo ao Velas Lucrativas!</p>
      <p>Estes Termos de Serviço regulam o acesso e a utilização da plataforma Velas Lucrativas, disponível em <a href="https://velaslucrativasbr.lovable.app">https://velaslucrativasbr.lovable.app</a>.</p>
      <p>Ao acessar, cadastrar-se ou utilizar a plataforma, você declara que leu e concorda com as condições descritas neste documento.</p>
      <p>Se não concordar com estes termos, não utilize os serviços da plataforma.</p>

      <section aria-labelledby="sobre-plataforma">
        <h2 id="sobre-plataforma">1. Sobre a plataforma</h2>
        <p>O Velas Lucrativas é uma plataforma digital que disponibiliza ferramentas para auxiliar na criação, personalização, dimensionamento e preparação de artes destinadas à produção de velas personalizadas.</p>
        <p>Entre os recursos disponibilizados podem estar:</p>
        <ul>
          <li>Ferramentas de dimensionamento de imagens e artes.</li>
          <li>Organização de imagens em folhas para impressão.</li>
          <li>Modelos e elementos gráficos disponíveis na plataforma.</li>
          <li>Armazenamento e gerenciamento de projetos.</li>
          <li>Exportação de arquivos para impressão.</li>
          <li>Recursos adicionais disponibilizados conforme o plano contratado.</li>
        </ul>
        <p>Os recursos podem ser atualizados, modificados ou ampliados ao longo do tempo.</p>
      </section>

      <section aria-labelledby="cadastro-conta">
        <h2 id="cadastro-conta">2. Cadastro e conta do usuário</h2>
        <p>Para utilizar determinadas funcionalidades, poderá ser necessário criar uma conta.</p>
        <p>O usuário compromete-se a:</p>
        <ul>
          <li>Fornecer informações verdadeiras e atualizadas.</li>
          <li>Manter a confidencialidade de suas credenciais de acesso.</li>
          <li>Não compartilhar sua conta de maneira que viole as condições do plano contratado.</li>
          <li>Comunicar qualquer acesso não autorizado à sua conta.</li>
          <li>Não utilizar a plataforma para atividades ilegais ou fraudulentas.</li>
        </ul>
        <p>O usuário é responsável pelas atividades realizadas por meio de sua conta, ressalvadas as hipóteses de responsabilidade previstas na legislação aplicável.</p>
      </section>

      <section aria-labelledby="planos">
        <h2 id="planos">3. Planos gratuitos e pagos</h2>
        <p>O Velas Lucrativas poderá disponibilizar recursos gratuitos e planos pagos.</p>
        <p>As funcionalidades, limites de utilização, preços e condições de cada plano serão apresentados na própria plataforma ou durante o processo de contratação.</p>
        <p>Os planos pagos poderão incluir funcionalidades adicionais, limites ampliados de utilização e acesso a recursos exclusivos.</p>
        <p>A contratação de um plano pago implica concordância com o preço, a periodicidade e as condições apresentadas no checkout no momento da compra.</p>
      </section>

      <section aria-labelledby="pagamentos">
        <h2 id="pagamentos">4. Pagamentos e processamento</h2>
        <p>Os pagamentos poderão ser processados por meio da Paddle e de outros provedores de pagamento eventualmente disponibilizados pela plataforma.</p>
        <p>Conforme a disponibilidade e elegibilidade da transação, poderão ser oferecidos métodos como:</p>
        <ul>
          <li>Cartão de crédito.</li>
          <li>Pix.</li>
          <li>Pix Automático para assinaturas recorrentes.</li>
          <li>PayPal.</li>
          <li>Outros métodos apresentados no checkout.</li>
        </ul>
        <p>A disponibilidade dos métodos depende das condições do provedor de pagamento, do país, da moeda e da modalidade de contratação.</p>
        <p>Os dados financeiros são processados conforme os procedimentos de segurança e as políticas do respectivo provedor de pagamento.</p>
        <p>O Velas Lucrativas não solicita que o usuário envie números completos de cartões ou códigos de segurança por mensagens ou canais não autorizados.</p>
      </section>

      <section aria-labelledby="assinaturas">
        <h2 id="assinaturas">5. Assinaturas e cobranças recorrentes</h2>
        <p>Os planos por assinatura poderão ser contratados em periodicidade mensal ou anual, conforme as opções disponibilizadas.</p>
        <p>Ao contratar uma assinatura recorrente, o usuário autoriza as cobranças correspondentes ao plano escolhido, conforme o método de pagamento e as condições apresentadas no checkout.</p>
        <p>A renovação poderá ocorrer automaticamente até que a assinatura seja cancelada.</p>
        <p>No caso de Pix Automático, o usuário deverá conceder a autorização de cobrança recorrente solicitada pela instituição financeira. A autorização não significa que todas as cobranças futuras já foram liquidadas.</p>
        <p>O acesso aos recursos pagos poderá depender da confirmação do pagamento pelo provedor responsável.</p>
      </section>

      <section aria-labelledby="cancelamento">
        <h2 id="cancelamento">6. Cancelamento da assinatura</h2>
        <p>O usuário poderá solicitar o cancelamento da assinatura pelos meios disponibilizados na plataforma ou pelo canal de atendimento.</p>
        <p>O cancelamento interrompe as futuras renovações, respeitadas as condições do plano contratado e as regras do provedor de pagamento.</p>
        <p>Salvo disposição legal ou contratual mais favorável, o cancelamento não implica reembolso automático de valores referentes a períodos já utilizados.</p>
        <p>O acesso aos recursos pagos poderá permanecer disponível até o término do período já pago, conforme as condições da contratação.</p>
      </section>

      <section aria-labelledby="reembolsos">
        <h2 id="reembolsos">7. Reembolsos e direito de arrependimento</h2>
        <p>O Velas Lucrativas respeita os direitos dos consumidores previstos na legislação brasileira, especialmente no Código de Defesa do Consumidor.</p>
        <p>Nas contratações realizadas fora do estabelecimento comercial, será respeitado o direito de arrependimento previsto no artigo 49 do Código de Defesa do Consumidor, quando aplicável, incluindo o prazo legal de sete dias.</p>
        <p>Solicitações de cancelamento ou reembolso poderão ser realizadas pelo canal de atendimento informado neste documento.</p>
        <p>Quando o pagamento tiver sido processado pela Paddle, o procedimento de reembolso observará também os mecanismos operacionais do provedor, sem prejudicar os direitos legais do consumidor.</p>
        <p>Nenhuma disposição destes termos tem a finalidade de eliminar ou restringir direitos obrigatórios previstos na legislação.</p>
      </section>

      <section aria-labelledby="arquivos-projetos">
        <h2 id="arquivos-projetos">8. Utilização dos arquivos e projetos</h2>
        <p>O usuário poderá utilizar as ferramentas da plataforma para criar e preparar suas próprias artes e projetos.</p>
        <p>O usuário é responsável por garantir que possui os direitos ou autorizações necessários para utilizar imagens, fotografias, marcas, ilustrações e demais conteúdos enviados à plataforma.</p>
        <p>O usuário não poderá utilizar os recursos do Velas Lucrativas para:</p>
        <ul>
          <li>Violar direitos autorais ou de propriedade intelectual.</li>
          <li>Reproduzir ou distribuir conteúdos de terceiros sem autorização.</li>
          <li>Praticar atividades fraudulentas ou ilegais.</li>
          <li>Distribuir arquivos maliciosos.</li>
          <li>Tentar comprometer a segurança ou o funcionamento da plataforma.</li>
        </ul>
        <p>Os arquivos enviados pelo usuário permanecem de sua responsabilidade, observadas as condições de armazenamento e tratamento descritas na Política de Privacidade.</p>
      </section>

      <section aria-labelledby="propriedade-intelectual">
        <h2 id="propriedade-intelectual">9. Propriedade intelectual</h2>
        <p>A plataforma Velas Lucrativas, incluindo sua identidade visual, marca, código-fonte, organização, funcionalidades, elementos de interface e conteúdos próprios, é protegida pelas normas aplicáveis de propriedade intelectual.</p>
        <p>O acesso à plataforma não transfere ao usuário a propriedade desses elementos.</p>
        <p>É proibido copiar, modificar, distribuir, comercializar ou explorar indevidamente os componentes da plataforma sem autorização.</p>
        <p>Os direitos sobre imagens e materiais de terceiros permanecem pertencendo aos respectivos titulares.</p>
      </section>

      <section aria-labelledby="disponibilidade">
        <h2 id="disponibilidade">10. Disponibilidade e manutenção</h2>
        <p>O Velas Lucrativas busca manter a plataforma disponível e funcional.</p>
        <p>Entretanto, poderão ocorrer interrupções temporárias decorrentes de:</p>
        <ul>
          <li>Manutenção técnica.</li>
          <li>Atualizações e melhorias.</li>
          <li>Falhas de conexão ou infraestrutura.</li>
          <li>Problemas em serviços de terceiros.</li>
          <li>Eventos fora do controle razoável da operação.</li>
        </ul>
        <p>Sempre que possível, eventuais manutenções programadas serão comunicadas aos usuários.</p>
      </section>

      <section aria-labelledby="responsabilidades">
        <h2 id="responsabilidades">11. Responsabilidades e limitações</h2>
        <p>O Velas Lucrativas disponibiliza ferramentas digitais de apoio à criação e preparação de artes.</p>
        <p>A plataforma não garante resultados financeiros, comerciais ou profissionais decorrentes da utilização de suas ferramentas.</p>
        <p>O usuário é responsável por conferir as dimensões, a qualidade e a adequação dos arquivos antes de realizar impressões ou utilizar os materiais na produção de seus produtos.</p>
        <p>Nenhuma disposição destes termos exclui responsabilidades que não possam ser afastadas pela legislação aplicável.</p>
      </section>

      <section aria-labelledby="privacidade">
        <h2 id="privacidade">12. Privacidade e proteção de dados</h2>
        <p>O tratamento de dados pessoais dos usuários será realizado conforme a legislação aplicável, especialmente a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018).</p>
        <p>As informações sobre coleta, utilização, armazenamento, compartilhamento e direitos dos titulares estão descritas na Política de Privacidade do Velas Lucrativas.</p>
        <p>A Política de Privacidade deve ser consultada em conjunto com estes Termos de Serviço.</p>
      </section>

      <section aria-labelledby="alteracoes">
        <h2 id="alteracoes">13. Alterações destes termos</h2>
        <p>Estes Termos de Serviço poderão ser atualizados para refletir mudanças nas funcionalidades, nos serviços, nas condições comerciais ou nas exigências legais.</p>
        <p>A versão atualizada será disponibilizada na plataforma, acompanhada da respectiva data de revisão.</p>
        <p>Alterações relevantes poderão ser comunicadas aos usuários pelos canais disponíveis.</p>
      </section>

      <section aria-labelledby="suspensao">
        <h2 id="suspensao">14. Suspensão ou encerramento de contas</h2>
        <p>O Velas Lucrativas poderá restringir ou suspender contas em situações de fraude, utilização ilegal, violação destes termos ou comprometimento da segurança da plataforma.</p>
        <p>Sempre que adequado e permitido pela legislação, o usuário será informado sobre a medida adotada e poderá solicitar esclarecimentos.</p>
        <p>O encerramento da conta não elimina direitos ou obrigações já constituídos.</p>
      </section>

      <section aria-labelledby="legislacao">
        <h2 id="legislacao">15. Legislação aplicável e resolução de conflitos</h2>
        <p>Estes termos serão interpretados conforme as leis da República Federativa do Brasil.</p>
        <p>Eventuais conflitos serão submetidos às autoridades e aos órgãos competentes, respeitadas as regras legais de competência e os direitos dos consumidores.</p>
      </section>

      <section aria-labelledby="contato">
        <h2 id="contato">16. Contato</h2>
        <p>Para dúvidas, solicitações, cancelamentos ou questões relacionadas à utilização da plataforma, entre em contato:</p>
        <p><strong>Plataforma:</strong> Velas Lucrativas</p>
        <p><a href="mailto:Ideiaslucrativaslab@hotmail.com">Ideiaslucrativaslab@hotmail.com</a></p>
        <p>Ao utilizar o Velas Lucrativas, o usuário declara estar ciente destes Termos de Serviço e concordar com as condições aplicáveis à utilização da plataforma.</p>
      </section>

      <aside aria-labelledby="hospedagem" className="mt-10 border-t border-border pt-6 text-sm text-muted-foreground">
        <h2 id="hospedagem">Informações complementares sobre hospedagem e estatísticas</h2>
        <p>A hospedagem e as estatísticas de visitas são fornecidas pela Lovable. As estatísticas da Lovable não utilizam cookies, não armazenam nada no dispositivo do visitante, não mantêm endereços IP e não identificam visitantes. A Lovable coleta esses dados para nós. A <a href="https://lovable.dev/privacy">Política de Privacidade da Lovable</a> explica como ela os trata.</p>
        <p>São registrados as páginas visitadas, a origem das visitas, o país, o navegador, o sistema operacional, o tipo de dispositivo, o tempo de permanência, a velocidade de carregamento, os erros, os cliques e os eventos de interação com agentes enviados pela plataforma. Os dados detalhados são mantidos por 90 dias e os resumos diários por um ano.</p>
        <p>Registramos cliques e outras ações para todos os visitantes, exceto quando o navegador envia um sinal de Controle Global de Privacidade (Global Privacy Control). Contamos estatísticas básicas de visita para todos os visitantes: páginas visitadas, tempo na página, velocidade de carregamento e erros. Isso não utiliza cookies e não identifica você.</p>
        <p>Nosso provedor de hospedagem define um cookie estritamente necessário. Ele garante que cada página carregada venha da mesma versão do site. Não contém informações sobre você e expira em até 7 dias.</p>
        <p>Separadamente dessas estatísticas, a plataforma utiliza a Lovable Cloud para autenticação e armazenamento de dados da conta, projetos, favoritas, arquivos e registros de uso. A sessão de acesso e um identificador de uso são armazenados no navegador; os registros de uso podem ser associados à conta conectada. O trabalho do estúdio também é salvo neste navegador para ser retomado. A Paddle recebe as informações necessárias ao processamento de pagamentos, conforme sua própria política de privacidade.</p>
      </aside>
    </article>
  );
}