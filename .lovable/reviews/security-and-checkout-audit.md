# Auditoria de segurança e checkout — 8 de dezembro de 2026

## Resultado
Preservados design, editor, catálogo, projetos e preços (R$ 19,90 mensal; R$ 199 anual). Franquia aumentada para 15 exportações totais, sem apagar usos. Nenhuma tabela, arquivo ou conta existente foi apagada. Conta temporária usada para testes; concessão Pro temporária foi restaurada ao plano gratuito.

## Falhas confirmadas e corrigidas
1. A função pública de arquivos assinava originais premium em templates.image_path. Havia 13 modelos premium ativos com original também referenciado como miniatura. O autorizador público agora bloqueia esses aliases. Originais legados protegidos exigem autenticação e acesso pago; administradores mantêm acesso. Capas/miniaturas distintas e originais gratuitos ativos continuam acessíveis.
2. has_role permitia consultar papéis de qualquer usuário. Agora usuários comuns consultam apenas a si; administradores e serviço interno autorizado mantêm consultas necessárias. O painel e as políticas continuam funcionando.
3. Um teste direto confirmou que profiles.plan podia ser alterado pelo usuário. Corrigidos privilégios por coluna e adicionado gatilho complementar contra alterações diretas. E-mail e consentimento continuam editáveis; administrador mantém sua função autorizada.
4. Assinatura ativa podia conceder acesso sem exigir transaction.completed. Agora paid_through registra exclusivamente períodos liquidados; autorização Pix, status ativo ou retorno do checkout não ampliam acesso. Eventos repetidos e fora de ordem permanecem idempotentes. Pagamento concluído chegando antes da criação da assinatura é tratado.
5. Catálogo maior que o limite de caminhos falhava ao carregar; as solicitações agora são divididas e a consulta de miniaturas não gera URL de filtro excessiva. Biblioteca real voltou a renderizar 59 packs ativos.
6. Cache de arte passa a ser separado por identidade e plano, evitando reutilização de imagens carregadas entre contas.

## Armazenamento e ambientes
- templates: privado; leitura/escrita/alteração/exclusão diretas só por administrador.
- pack-files: privado; mesmas restrições administrativas; originais entregues por função autenticada com plano verificado.
- user-images: privado; quatro operações limitadas à pasta do próprio usuário.
- database_export_08_12_26: privado, contém um arquivo e não tem política de leitura pública.
Nenhuma política de storage foi alterada: não foi encontrada permissão inadequada nesses quatro buckets.
Arquivos .env, .env.development e .env.production estão versionados. A plataforma recusou removê-los e editar .gitignore porque precisa dessas configurações para publicação. Preservados sem alterações. .env.example tem apenas nomes e valores vazios.
Foram examinados 26 commits disponíveis, arquivos de ambiente e padrões usuais de credenciais privadas: nenhuma chave privada identificada. Isso não garante ausência de todo possível segredo ou exposição fora do histórico acessível. Token de teste Paddle está versionado: manter repositório e prévia privados; se já foi público, verificar/rotacionar token de teste no provedor. Não há evidência de comprometimento nem rotação automática. Não há remote GitHub configurado no checkout; isso não confirma ausência de integração externa na plataforma.
Links temporários já emitidos continuam válidos até expirar; conteúdos baixados não podem ser revogados. Novos links de imagens são de dez minutos. Links de entrega por e-mail mantêm a validade existente após autorização.

## Arquivos e banco
Arquivos: src/lib/template-files.functions.ts, template-file-access.ts, templates.ts, packs.functions.ts, billing.ts, billing.functions.ts, plan.ts, checkout.ts, checkout-options.ts, payment-event.ts; src/hooks/useArtImage.ts; StepExport.tsx, PaywallDialog.tsx; planos.tsx, termos.tsx, _authenticated/assinatura.tsx, api/public/payments/webhook.ts; .env.example; AGENTS.md; roadmap.md; testes e preparação; package.json/bun.lock (PGlite apenas desenvolvimento).
Migrações 0010, 0011 e 0012: has_role, authorize_print_export, has_paid_access, apply_payment_event, períodos de liquidação, privilégio de atualização do perfil e protect_profile_plan_update. Políticas RLS existentes não foram removidas ou alteradas. Tipos do banco regenerados automaticamente.

## Checkout e métodos
Os dois preços existentes foram conferidos na API: BRL, mensal/anual, quantidades 1. Não há produto avulso cadastrado; criação aguarda produto e preço do usuário.
Checkout overlay já era adaptável e não limitava métodos a PayPal. Mantida escolha automática pela Paddle de país/moeda/dispositivo e métodos elegíveis. Melhorada recuperação de erro ao carregar checkout. Abertura dos dois planos validada, sem concluir compra.
Cartões são habilitados pela Paddle por padrão. Redes documentadas: Visa, Mastercard, American Express, Maestro, Cartes Bancaires, Dankort, UnionPay, JCB, Diners Club e Discover. Disponibilidade específica depende da transação e emissor.
Pix tradicional e Pix Automático são oficialmente suportados. Requerem cliente brasileiro e BRL; não há ciclo diário no catálogo atual. Transações Pix limitadas a BRL 14.000; mandato até 1,5 vezes o preço de renovação sem desconto. Renovação pode demorar sete dias, com notificação três dias antes da tentativa de cobrança. Acesso não é renovado antes da liquidação.
A leitura da configuração de métodos foi recusada pela lista de endpoints da ferramenta. Nenhum método foi declarado habilitado por esta intervenção. Habilitação e confirmação de Pix, PayPal e carteiras precisam do painel Paddle: Checkout → Checkout configuration → Payment methods → Pix (e outros métodos disponíveis) → Save. Conferir teste e produção separadamente.

## Testes
73 testes passaram em 10 arquivos, incluindo 11 testes que executam as funções SQL das migrações em PostgreSQL isolado: 15 usos, 16º recusado, idempotência, liquidação, renovação não paga recusada, cancelamento, evento fora de ordem, papéis, auto-upgrade e consentimento. Esses eventos são fixtures isoladas, não pagamentos Paddle reais.
No navegador real: anônimo bloqueado para original premium; gratuito bloqueado para originais/pack premium; gratuito permitido para original/pack gratuito; Pro manual temporário permitido para originais/pack premium; plano lido de volta na interface; alteração direta do próprio plano recusada após correção; consultas administrativas de terceiro negadas ao comum e permitidas ao admin; painel de genilsonsts01@gmail.com funcionando; PDF e PNG efetivamente baixados (PDF A4, PNG 2665×1654); biblioteca com imagens e sem overflow em celular; checkout mensal/anual exibido em teste; webhook sem assinatura respondeu 401.
A tentativa de arquivo de outra conta foi recusada, mas o caminho usado não tinha arquivo existente: prova complementar das políticas, não teste completo de duas contas com arquivos reais.
Autenticação via sessão autorizada funcionou. Cadastro com confirmação real de e-mail e recuperação por e-mail não foram executados. Pro foi testado por concessão manual em conta temporária, não por contratação real.
Não executados: compra concluída por cartão/PayPal/Pix, mandato Pix Automático, renovação/cancelamento/rejeição reais no provedor. Abertura de checkout não foi contada como compra bem-sucedida.
Compilação final: build OK.

## Teste manual antes de publicar
1. Confirmar aviso de modo de teste; habilitar métodos no painel Paddle de teste.
2. Em /planos, contratar mensal e anual em contas de teste. Cartão aprovado 4242 4242 4242 4242, CVC 123 e validade futura; recusado 4000 0000 0000 0002. Nunca usar cartão real no teste.
3. Conferir em Minha Assinatura e no backend que assinatura, pagamento concluído, período pago e acesso correspondem. Retornar do checkout sem pagar não pode liberar Pro.
4. Para Pix selecionar Brasil e BRL, escolher Pix e seguir as instruções de teste. Verificar autorização pendente sem acesso e transaction.completed concedendo o período correto. PayPal exige conta PayPal Sandbox.
5. Solicitar cancelamento e atualizar método no portal; conferir preservação até o período efetivamente pago. Renovação Pix só amplia acesso após liquidação. Repetir notificação deve manter uma única operação.
6. Fazer upload em duas contas de teste e tentar ler o arquivo existente da outra conta; validar cadastro e e-mails reais.
7. Publicar a versão corrigida após testes. Cobranças reais ainda dependem das páginas exigidas (incluindo reembolso), publicação, verificação e aprovação do provedor; status consultado não estava concluído. Regras de reembolso não foram inventadas nem alteradas.
