import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/politica-de-privacidade")({
  head: () => ({
    meta: [
      { title: "Política de Privacidade — Velas Lucrativas" },
      { name: "description", content: "Dados tratados pela Ideias Lucrativas no Velas Lucrativas, finalidades, armazenamento e direitos do titular." },
      { property: "og:title", content: "Política de Privacidade — Velas Lucrativas" },
      { property: "og:description", content: "Conheça o tratamento de dados da conta, projetos, assinaturas e estatísticas de visitas." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://velaslucrativasbr.lovable.app/politica-de-privacidade" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://velaslucrativasbr.lovable.app/politica-de-privacidade" }],
  }),
  component: PrivacyPolicy,
});

function PrivacyPolicy() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 text-base leading-relaxed text-foreground sm:px-6 sm:py-14 [&_a]:break-words [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-primary [&_p]:mt-4 [&_section]:mt-8 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
      <header className="border-b border-border pb-6">
        <h1 className="font-display text-3xl font-semibold leading-tight text-primary sm:text-4xl">Política de Privacidade — Velas Lucrativas</h1>
        <p><strong>Última atualização: <time dateTime="2026-12-08">8 de dezembro de 2026</time></strong></p>
      </header>
      <section>
        <h2>1. Responsável e contato</h2>
        <p>A Ideias Lucrativas é responsável pela plataforma Velas Lucrativas e atua como controladora dos dados pessoais tratados para oferecer seus serviços. Esta política descreve o tratamento de dados em conformidade com os direitos previstos na Lei Geral de Proteção de Dados Pessoais (LGPD, Lei nº 13.709/2018).</p>
        <p>Para dúvidas ou solicitações sobre seus dados, escreva para <a href="mailto:Ideiaslucrativaslab@hotmail.com">Ideiaslucrativaslab@hotmail.com</a>.</p>
      </section>
      <section>
        <h2>2. Dados e finalidades</h2>
        <ul>
          <li><strong>Cadastro e acesso:</strong> e-mail, identificador da conta, senha quando escolhida e informações de sessão, para criar a conta, autenticar, recuperar o acesso e manter a sessão.</li>
          <li><strong>Conta:</strong> plano, permissões de acesso e preferência de recebimento de novidades, para disponibilizar os recursos autorizados e registrar a escolha sobre comunicações.</li>
          <li><strong>Projetos e arquivos:</strong> nomes dos projetos, medidas da vela, configurações da arte, referências às estampas, imagens enviadas, favoritas e datas dos registros, para salvar, reabrir e editar seu trabalho.</li>
          <li><strong>Utilização:</strong> ações como dimensionamento, seleção de estampas, exportações, projetos salvos e downloads; identificador de uso e, quando conectado, identificador da conta, para acompanhar o uso das ferramentas. Os registros de exportação permitem controlar a franquia gratuita.</li>
          <li><strong>Feedback e contato:</strong> respostas enviadas pelo formulário de avaliação e informações que você fornecer ao atendimento, para receber avaliações e tratar solicitações.</li>
          <li><strong>Assinaturas:</strong> identificadores de cliente, assinatura, transação e eventos de pagamento, plano contratado, status e períodos pagos, para vincular a compra à conta e atualizar o acesso após confirmação do pagamento.</li>
        </ul>
        <p>A senha é enviada ao serviço de autenticação. Não envie senhas, números completos de cartão ou códigos de segurança ao nosso contato.</p>
      </section>
      <section>
        <h2>3. Bases legais</h2>
        <p>O tratamento necessário para criar e acessar a conta, salvar projetos e disponibilizar o plano contratado se relaciona à execução do contrato ou aos procedimentos solicitados pelo titular antes da contratação. A opção de receber novidades é registrada mediante consentimento; você pode pedir sua retirada pelo contato acima.</p>
        <p>Os registros de acesso, uso e erros servem à operação e avaliação do serviço. A definição específica da base legal para esses registros e de eventuais obrigações legais de conservação deve ser avaliada pela controladora; esta política não presume consentimento nem interesse legítimo para todo tratamento.</p>
      </section>
      <section>
        <h2>4. Serviços e compartilhamento</h2>
        <p>A Lovable fornece hospedagem e estatísticas de visitas. A Lovable Cloud fornece autenticação, banco de dados e armazenamento dos dados e arquivos da aplicação.</p>
        <p>O checkout utiliza a Paddle. O e-mail e o identificador da conta são enviados para associar a compra ao usuário. A Paddle atua como revendedora e Merchant of Record das compras realizadas por seu checkout, cuidando do processamento de pagamentos e dos mecanismos comerciais de cobrança, tributos, recibos e atendimento relacionado à compra. A plataforma recebe eventos de assinatura e pagamento para atualizar o acesso. Consulte a <a href="https://www.paddle.com/legal/privacy">Política de Privacidade da Paddle</a>.</p>
        <p>O envio de packs por e-mail possui integração com a Resend e depende de sua configuração. Quando esse envio está configurado e é solicitado, o e-mail do destinatário e a mensagem com os links do pack são encaminhados à Resend; a existência da integração não significa que o envio esteja ativo.</p>
        <p>As fontes da interface são carregadas de Google Fonts, o que faz seu navegador solicitar os arquivos ao Google. Se você conectar um agente à plataforma, as ferramentas autorizadas poderão consultar seus projetos com as permissões da sua conta; não conecte serviços nos quais não confia.</p>
        <p>Não são afirmados nesta política outros fornecedores, destinos internacionais ou mecanismos de transferência que não tenham sido confirmados.</p>
      </section>
      <section>
        <h2>5. Estatísticas de visitas da Lovable</h2>
        <p>As estatísticas da Lovable não utilizam cookies, não armazenam nada no dispositivo do visitante, não mantêm endereços IP e não identificam visitantes. A Lovable coleta esses dados para nós. A <a href="https://lovable.dev/privacy">Política de Privacidade da Lovable</a> explica como ela os trata.</p>
        <p>São registrados as páginas visitadas, a origem das visitas, o país, o navegador, o sistema operacional, o tipo de dispositivo, o tempo de permanência, a velocidade de carregamento, os erros, os cliques e os eventos de utilização das ferramentas de agentes enviados pela plataforma. Os dados detalhados são mantidos por 90 dias e os resumos diários por um ano.</p>
        <p>Registramos cliques e outras ações para todos os visitantes, exceto quando o navegador envia um sinal de Controle Global de Privacidade (Global Privacy Control).</p>
        <p>Contamos estatísticas básicas de visita para todos os visitantes: páginas visitadas, tempo na página, velocidade de carregamento e erros. Isso não utiliza cookies e não identifica você.</p>
        <p>Separadamente dessas estatísticas, os registros de uso da própria aplicação podem ser associados à conta conectada e a um identificador salvo no navegador.</p>
      </section>
      <section>
        <h2>6. Cookies e armazenamento no navegador</h2>
        <p>Nosso provedor de hospedagem define um cookie estritamente necessário. Ele garante que cada página carregada venha da mesma versão do site. Não contém informações sobre você e expira em até 7 dias.</p>
        <p>A aplicação guarda a sessão de acesso, um identificador de uso e o estado do estúdio no armazenamento local do navegador. Esse armazenamento é diferente de cookies e permite manter o acesso e retomar o trabalho; arquivos de imagem e URLs temporárias de imagem não são persistidos no estado do estúdio.</p>
        <p>Você pode sair da conta e apagar os dados do site nas configurações do navegador. Isso pode encerrar a sessão e remover ajustes locais, mas não exclui automaticamente os dados da conta no serviço.</p>
        <p>O checkout é carregado pela Paddle e segue suas políticas. Não atribuímos nomes, finalidades ou prazos específicos aos cookies do checkout sem confirmação do provedor.</p>
      </section>
      <section>
        <h2>7. Retenção e encerramento da conta</h2>
        <p>O prazo definido pela Ideias Lucrativas para manter os dados da conta, projetos e arquivos após o encerramento da conta é de 48 horas. Depois desse prazo, esses dados devem ser excluídos ou anonimizados pela responsável. Solicite o encerramento e esclarecimentos pelo contato desta política.</p>
        <p>Esse prazo é uma política de atendimento informada pela responsável; não significa que haja exclusão automática programada na aplicação. Excluir um projeto na plataforma também não equivale a encerrar a conta ou apagar todos os arquivos enviados.</p>
        <p>O prazo acima não define a retenção independente da Paddle nem substitui os prazos das estatísticas da Lovable informados na seção 5. Prazos específicos para registros financeiros, de uso, de atendimento e cópias de segurança não foram definidos nesta política e precisam de confirmação da responsável.</p>
      </section>
      <section>
        <h2>8. Segurança</h2>
        <p>A plataforma utiliza autenticação, permissões por conta para projetos e favoritas e verificações de acesso aos arquivos protegidos. Os arquivos de packs são disponibilizados por links temporários após a autorização aplicável. Os eventos recebidos da Paddle têm sua assinatura verificada antes do processamento.</p>
        <p>Esses controles não são uma garantia de ausência de incidentes. Proteja suas credenciais e comunique suspeitas de acesso indevido pelo canal de contato. Não afirmamos certificações ou características de criptografia não verificadas.</p>
      </section>
      <section>
        <h2>9. Seus direitos</h2>
        <p>Nos termos da LGPD, você pode solicitar confirmação do tratamento, acesso, correção, informações sobre compartilhamento, portabilidade quando aplicável, anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados de forma irregular, e eliminação de dados tratados com consentimento nas hipóteses legais.</p>
        <p>Você também pode retirar consentimento, pedir informações sobre as consequências de não consentir, opor-se a tratamento nas situações previstas em lei e solicitar revisão de decisões exclusivamente automatizadas quando aplicável. Os pedidos serão tratados respeitando as condições e os prazos legais. Você pode apresentar uma petição à Autoridade Nacional de Proteção de Dados (ANPD).</p>
        <p>Envie sua solicitação para <a href="mailto:Ideiaslucrativaslab@hotmail.com">Ideiaslucrativaslab@hotmail.com</a>, usando preferencialmente o e-mail da conta. Podemos precisar confirmar a titularidade antes de fornecer ou alterar dados.</p>
      </section>
    </article>
  );
}