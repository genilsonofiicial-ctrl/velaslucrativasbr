# Folha com várias estampas (passo 4 — Exportar)

## O que mudou nesta revisão
- A folha múltipla tem downloads ilimitados: não chama `authorizeExport` e não consome as 15 exportações gratuitas.
- O botão "Baixar folha (PDF)" baixa sem cobrança e sem desconto de exportação, mantendo o login exigido hoje pelo StepExport. No celular continua o segundo toque, que é necessário para o arquivo ser salvo.
- O botão "Baixar PDF" atual e sua cobrança continuam iguais.
- O bloco recebe só a função de entrega do arquivo, sem a de autorização.

## O que foi conferido no código
- `StepExport` obtém `calc = useCandleCalc()`, `result = calc.ok ? calc.result : null`, `inputs = useStudio(s => s.inputs)`, `parsed = parseStudioInputs(inputs)` (margem em `parsed.input.printerMarginCm`), `transform = useStudio(s => s.transform)` e a imagem por `useArtImage()`.
- A arte é desenhada com `renderArtCanvas(image, artWidth, artHeight, transform, dpi, "#ffffff")`; o dpi vem de `MAX_PIXELS = 16_000_000` (limite do iPhone), no máximo 300.
- Os arquivos são preparados antes do clique (useEffect com atraso de 250 ms); o clique chama `exportFile`, que passa por `authorizeExport({ exportId, format, environment, templateId })`, mostra o paywall se negado e, no celular, exige um segundo toque para salvar.
- `buildPrintPdf`: jsPDF em cm; marcas de corte nos 4 cantos (afastamento 0,15 cm, traço 0,5 cm); quadrado de 5 cm no espaço livre acima/à esquerda da arte ou na página 2 com aviso; rodapé com as medidas em todas as páginas.

## Conflitos com a especificação (e como resolvo)
1. **Marcas de corte com espaçamento de 0,3 cm**: as marcas atuais (0,65 cm para fora) invadiriam a estampa vizinha. Na folha, desenho marcas só na borda externa da grade, alinhadas a cada linha de corte (colunas e linhas). O PDF atual não muda.
2. **Reaproveitar sem alterar `buildPrintPdf`**: crio funções internas novas em `pdf.ts` (quadrado de calibração e rodapé) usadas apenas por `buildSheetPdf`, com o mesmo texto e as mesmas medidas. `buildPrintPdf` fica intacta, ao custo de uma pequena repetição de código.
3. **Calibração**: a grade costuma ocupar a folha toda, então o quadrado vai quase sempre para a página 2, com o mesmo aviso de hoje. Só fica na página 1 se sobrar uma faixa livre de pelo menos 5,2 cm acima da grade.
4. **Estampa girada**: o canvas é gerado uma única vez e girado 90° em outro canvas com o mesmo número de pixels, então o limite do iPhone é respeitado. No PDF a mesma imagem é reaproveitada em todos os encaixes (um único alias no jsPDF), então o arquivo não cresce com a quantidade.
5. **Cobrança**: nenhuma nesta fase. A folha múltipla não passa por `authorizeExport`, então um limite futuro terá de ser adicionado nesse botão.

## Arquivos
- `src/lib/candle.ts`: nova função pura `layoutSheet` (calculateCandle não muda).
- `src/test/candle.test.ts`: novos testes de `layoutSheet`.
- `src/lib/pdf.ts`: nova `buildSheetPdf` e funções internas novas.
- `src/components/studio/SheetLayoutBlock.tsx` (novo): o bloco da tela.
- `src/components/studio/StepExport.tsx`: só monta o bloco abaixo do PDF e repassa o que ele precisa (imagem, transform, medidas, folha, margem, marcas de corte e a função de entrega do arquivo).

## Cálculo — layoutSheet(artW, artH, sheet, printerMarginCm, gapCm = 0.3)
```text
área útil = folha (em pé ou deitada) − 2 × margem
para cada {em pé, deitada} × {normal, girada}:
  w,h = medidas da estampa (trocadas se girada)
  cols = floor((útilW + gap) / (w + gap)); rows = idem com a altura
  count = cols × rows
vence a maior quantidade; empate → em pé e sem girar
grade centralizada: x0 = margem + (útilW − (cols·w + (cols−1)·gap)) / 2
slots[i] = { x: x0 + c·(w+gap), y: y0 + r·(h+gap), w, h }  (cm, a partir do canto da folha)
nada cabe → { count: 0, slots: [] }
```
Tolerância de 1e-9 para medidas que cabem exatamente. Testes: arte que cabe 1 vez, várias por folha, caso em que girar vence, folha deitada vencendo, Carta e A4, arte maior que a folha retornando 0, slots dentro da área útil e sem sobreposição.

## PDF — buildSheetPdf
Recebe `{ artCanvas, artW, artH, sheet, printerMarginCm, cutMarks, layout, filled: boolean[] }`. Abre a página na orientação de `layout`, coloca a imagem (girada quando `rotated`) só nos encaixes preenchidos, desenha as marcas da borda externa, a calibração e o mesmo rodapé.

## Tela e interação
- Card `card-soft` "Folha com várias estampas" logo abaixo do bloco do PDF.
- Mensagem: "Cabem X estampas nesta folha (A4 em pé/deitada)"; com 0 encaixes, usa `MSG_TOO_BIG_FOR_SHEET` e esconde o resto.
- Prévia em escala (SVG com viewBox em cm): folha, área útil tracejada e encaixes em linha fina; encaixes preenchidos mostram uma miniatura de baixa resolução da arte atual.
- Todos começam preenchidos. Clicar num encaixe (botão acessível com aria-pressed) esvazia ou preenche. Botão outline "Preencher todos" e contador "X de Y encaixes usados".
- O estado dos encaixes volta a "todos preenchidos" quando mudam as medidas, a folha ou a margem.
- "Baixar folha (PDF)" (gold): o PDF é preparado antes do clique, como o atual (canvas com dpi limitado por MAX_PIXELS). O botão fica desativado com 0 encaixes usados e mantém o mesmo requisito de login do download atual (hoje `exportFile` não baixa sem usuário conectado), mas sem cobrança e sem desconto de exportação; no celular, um segundo toque salva o arquivo. Registra o evento `export_sheet_pdf` com `track()` só para estatística, sem efeito na franquia.

## Riscos
- Memória no celular: um canvas extra do mesmo tamanho do atual; a prévia usa só uma miniatura.
- Arte não retangular ou transparente: o PDF usa fundo branco, como hoje.
- Medidas muito próximas do limite podem mudar a contagem por arredondamento; a tolerância e os testes cobrem isso.
- Por ser ilimitada, a folha múltipla permite imprimir sem gastar a franquia; essa é a decisão desta fase.
- A pausa nas vendas e o limite de 15 exportações gratuitas continuam como estão.

## Verificação após aprovação
Testes de `layoutSheet`, a verificação de compilação e uma conferência rápida da tela no navegador (contagem e clique nos encaixes), sem baixar arquivos que consumam exportações reais.
