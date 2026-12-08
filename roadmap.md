# Roadmap

## Redução de tráfego da biblioteca
- [x] Remover atualização automática a cada minuto e reduzir novas miniaturas/capas para até 50 KiB sem alterar originais ou arquivos já armazenados
- [x] Compressão verificada em Chromium (imagens grandes: cerca de 44 KB; pequena: 6,6 KB), diff sem erros e compilação aprovada; não publicado

## Políticas públicas — dezembro de 2026
- [x] Aplicar integralmente o texto de reembolso enviado pelo usuário na página existente, sem novas funcionalidades; preservar referência complementar Paddle
- [x] Inspecionar cadastro, conta, projetos/arquivos, estatísticas, Paddle e configurações de publicação
- [x] Criar /politica-de-privacidade e /politica-de-reembolso com links preservados; prazo informado de 48 horas, sem inventar exclusão automática
- [x] Verificar acesso direto/refresh e rodapé no celular/desktop, 11 testes de rotas e compilação aprovados; sem publicação
- [ ] Confirmar bases legais dos registros de uso, retenção financeira/atendimento/backups e procedimento operacional de exclusão em 48 horas — dependem da responsável; páginas não certificam adequação jurídica nem aprovação Paddle

## Termos de Serviço — dezembro de 2026
- [x] Criar página pública /termos-de-servico com as 16 seções integrais e link no rodapé, preservando /termos
- [x] Verificar acesso direto, atualização da página e link global sem login em celular/desktop; 9 testes de navegação e compilação automática aprovados; não publicado

## Checkout inteligente — dezembro de 2026
- [x] Revisar integração e catálogo Paddle; consultar documentação oficial de Pix e métodos elegíveis
- [x] Preservar checkout automático sem lista fixa de métodos; documentar limitações externas
- [ ] Habilitar e confirmar Pix/PayPal/carteiras na conta — bloqueado: configurações de métodos indisponíveis pelas ferramentas; exige painel Paddle
- [x] Vincular acesso e renovação à liquidação confirmada, com idempotência e sem mudanças de preço
- [x] Testar controles financeiros e abertura dos dois checkouts; documentar testes manuais
- [ ] Concluir compras cartão/PayPal/Pix e ciclo financeiro no provedor — bloqueado: interação manual no checkout e ativação dos métodos
- [ ] Criar compra avulsa com os valores informados de R$ 19,90 e R$ 199,00 — bloqueado: confirmar acesso por 1/12 meses sem renovação ou somente assinaturas com Pix Automático

## Auditoria de segurança — dezembro de 2026
- [x] Restringir originais premium sem bloquear capas, miniaturas e modelos gratuitos
- [x] Restringir consultas de papéis de terceiros preservando administradores e RLS
- [x] Manter exemplo sem valores e inspecionar histórico (nenhuma chave privada identificada)
- [ ] Retirar ambientes e alterar .gitignore — bloqueado: plataforma exige ambientes rastreados e gerencia .gitignore; configurações públicas preservadas
- [x] Auditar os quatro buckets e corrigir somente permissões inadequadas confirmadas
- [x] Aumentar a franquia para 15 exportações sem zerar usos existentes
- [x] Executar testes de segurança e regressão; relatar limites e ações manuais
- [x] Confirmar o administrador informado e validar o painel sem alterar sua conta

## Evolução SaaS — implementação aprovada
- [x] Diagnosticar editor, projetos, biblioteca, regras atuais e situação dos pagamentos
- [x] Aprovar diagnóstico e decisões de transição do limite gratuito
- [x] Preservar modelos e adaptar administração ao catálogo de packs existente
- [x] Completar restauração de projetos por estampa e favoritos privados persistentes
- [x] Configurar sete exportações gratuitas totais com controle seguro no servidor
- [x] Implementar mensal R$ 19,90 e anual R$ 199,00, checkout e assinatura verificada
- [x] Adicionar conta, assinatura, comparação de preços e mensagens de conversão
- [x] Executar 35 testes unitários essenciais e verificar planos, biblioteca e proteção de rotas em desktop/celular
- [ ] Completar cadastro com e-mail, projetos/favoritos/uploads entre contas — bloqueado: validação manual de e-mail e contas; exportação, painel e controles de acesso já verificados nesta auditoria
- [ ] Validar liquidação, renovação e cancelamento reais de teste — bloqueado: checkout manual; abertura mensal/anual e lógica isolada já verificadas
- [ ] Habilitar cobranças reais após publicação, verificação e aprovação externa

## Feito
- [x] Design system, layout, telas iniciais, Cloud, tabelas + RLS, buckets, login, useAuth/ProtectedRoute

## Agora
- [x] Integrações de agentes: ativar OAuth e preservar retorno do consentimento no login/cadastro
- [x] Servidor MCP protegido: cálculo de medidas, modelos ativos e projetos do próprio usuário
- [x] Ferramentas WebMCP nas telas de medidas e biblioteca, com telemetria
- [x] Extrair manifesto, testar fluxos locais e verificar build
- [ ] Testar aprovação/recusa no endereço publicado (aguarda republicação)
- [x] src/lib/candle.ts (funções puras) + testes Vitest obrigatórios
- [x] Etapa 1 Medidas (vírgula, presets, "Tenho a circunferência", opções avançadas, selo cabe/não cabe)
- [x] Biblioteca: grade 2/4 col, filtros tema/ocasião/busca, Pro, painel de detalhe, skeleton, vazio, imagens do bucket
- [x] Seed 50 modelos (SVG provisório) + upload ao bucket templates
- [x] Etapa 2 Arte: biblioteca + "Usar minha própria imagem" (user-images, aviso <150 DPI)
- [x] Assistente 4 etapas com barra de progresso + store
- [x] Etapa 3 Ajustar: prévia plana com régua, controles, desfazer/centralizar, prévia na vela
- [x] Etapa 4 Exportar: PDF (jsPDF), PNG 300 DPI, Canva, salvar, JSON, checklist, limite atualizado de sete usos totais, paywall, src/config.ts
- [x] /minhas-velas: listar, abrir, duplicar, renomear, apagar
- [x] Eventos de uso + pesquisa rápida pós-exportação
- [x] /admin/modelos, /admin/metricas, /admin/usuarios
- [x] /guia com conteúdo original
- [x] Acabamento: acessibilidade, carregando/erro, meta tags, textos pt-BR

- [x] Termos e privacidade com vendedor Velas Lucrativas e atendimento Contato@ideiaslucrativaslab.com.br
