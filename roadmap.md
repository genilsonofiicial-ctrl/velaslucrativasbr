# Roadmap

## Auditoria de segurança — dezembro de 2026
- [ ] Restringir originais premium sem bloquear capas, miniaturas e modelos gratuitos
- [ ] Restringir consultas de papéis de terceiros preservando administradores e RLS
- [ ] Retirar ambientes reais do versionamento, manter exemplo e inspecionar histórico
- [ ] Auditar os quatro buckets e corrigir somente permissões inadequadas confirmadas
- [ ] Aumentar a franquia para 15 exportações sem zerar usos existentes
- [ ] Executar testes de segurança e regressão; relatar limites e ações manuais
- [ ] Confirmar o administrador informado e validar o painel sem alterar sua conta

## Evolução SaaS — implementação aprovada
- [x] Diagnosticar editor, projetos, biblioteca, regras atuais e situação dos pagamentos
- [x] Aprovar diagnóstico e decisões de transição do limite gratuito
- [x] Preservar modelos e adaptar administração ao catálogo de packs existente
- [x] Completar restauração de projetos por estampa e favoritos privados persistentes
- [x] Configurar sete exportações gratuitas totais com controle seguro no servidor
- [x] Implementar mensal R$ 19,90 e anual R$ 199,00, checkout e assinatura verificada
- [x] Adicionar conta, assinatura, comparação de preços e mensagens de conversão
- [x] Executar 35 testes unitários essenciais e verificar planos, biblioteca e proteção de rotas em desktop/celular
- [ ] Validar cadastro, sete exportações reais, projetos, favoritos, uploads e isolamento entre contas — bloqueado: criação da conta de teste recusada
- [ ] Validar checkout mensal/anual, confirmação, renovação e cancelamento reais de teste — bloqueado: conta de teste não autorizada; não foram simulados pagamentos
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
