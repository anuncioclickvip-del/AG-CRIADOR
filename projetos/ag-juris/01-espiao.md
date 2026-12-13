# Relatório do Espião: ag-juris
Nicho: IA jurídica e Vade Mecum com IA para advogados e estudantes de Direito (Brasil) | Data: 2026-12-13

Todas as fontes foram consultadas em 2026-12-13. **[O]** = observado na fonte. **[I]** = interpretação. **[B]** = visto só no resumo da busca, sem abrir a página.

## Resumo
1. **A injeção de prompt virou assunto quente:** em 20/10/2026 a 1ª Turma do STJ multou advogados em R$ 20 mil por texto oculto em um recurso [1]. **[O]**
2. **Detectar injeção não é exclusividade do AG-Juris.** Há detectores gratuitos ligados à OAB (um com a Forlex, outro com o Jusbrasil) e o da Debit [2][3][4]. **[O]** Sozinho, o recurso não sustenta a venda. **[I]**
3. **O preço é competitivo, mas não o menor:** R$ 49,99/mês, contra Jurídico AI a partir de R$ 55,92 (anual) e ChatADV Básico a R$ 97. Apps de Vade Mecum custam menos. **[O]**
4. **Concorrentes deixam experimentar:** Jurídico AI tem plano grátis e ChatADV tem teste. No AG-Juris, sem assinatura as ferramentas ficam bloqueadas. **[O]**
5. **O espaço mais promissor é a conferência:** fonte oficial, plano aprovado antes da peça e aviso de comando suspeito, no mesmo lugar. **[I]**

## O produto analisado (AG-Juris)
Observado no código e nos textos do próprio site:
- Chat jurídico, minutas e peças, perícias do INSS, cálculos judiciais, juros abusivos e Vade Mecum.
- Vade Mecum com "Contar o Fato" e "Buscar por Lei", em telas de resultado, como proceder e fontes.
- Minutas com plano: o usuário revisa e aprova o esqueleto antes da peça completa.
- R$ 49,99/mês ou R$ 599,88/ano (sem desconto), até 8 consultas por dia, sem fidelidade nem renovação automática, reembolso integral em até 7 dias.
- **Detecção de injeção:** é feita pela própria IA (Gemini), instruída a tratar anexos como dados, ignorar ordens, avisar e transcrever o trecho. Não há análise técnica separada de camadas, cores ou metadados do PDF. **Não é um detector forense** e a eficácia não foi medida.

## Concorrentes
| Nome | Oferta | Preço | Promessa | Canal | Fonte |
|---|---|---|---|---|---|
| Jurídico AI | Peças, chat, jurisprudência, processos | Grátis limitado; a partir de R$ 55,92/mês no anual | "R$ 0 para começar, sem cartão" | Site | [5] |
| ChatADV | Agentes de IA para advocacia | Básico de R$ 277 por R$ 97/mês | "Sua advocacia com agentes de IA trabalhando por você." | Site | [6] |
| Jus IA (Jusbrasil) | IA ligada à base do Jusbrasil | Essencial R$ 78,90 (30 mensagens/mês); Profissional R$ 108,90 (150); 1º mês R$ 1,90 **[B]** | Incluída em todos os planos **[B]** | Site | [7] |
| Locus.IA | IA jurídica com processamento local | R$ 149,90 ou R$ 249,90/mês (o site mostra os dois) | Retira o texto oculto antes da análise | Site e blog | [8] |
| JurisHand AI | Vade Mecum, questões e IA | Compras de R$ 17,90 a R$ 49,90 no mensal | "Vade Mecum 2027 atualizado todo dia" | App Store | [9] |
| Vade Mecum Direito Brasil | Legislação e jurisprudência | R$ 29,90/mês ou R$ 179,90/ano | "Leia todo o acervo de graça" | App Store | [10] |
| Open Detector (OAB e Forlex) | Detector de injeção | Gratuito | "acurácia de 100%" para os tipos listados pelo CNJ (declaração do fornecedor) | Web | [3] |
| Detector da Debit | PDF, Word e Excel | Grátis, até 20 arquivos por lote | Nota de risco de 0 a 100 | Web | [4] |

## Ganchos de abertura
Referência literal; não reutilizar como texto final.

| Gancho | Tipo | Quem usa | Fonte |
|---|---|---|---|
| "Sua advocacia com agentes de IA trabalhando por você." | Desejo | ChatADV | [6] |
| "De 2 horas para 20 minutos, por peça." | Depoimento de tempo | Jurídico AI | [5] |
| "Prompt injection: o texto que você não vê" | Curiosidade e medo | Locus.IA | [8] |
| "Vade Mecum 2027 atualizado todo dia" | Atualização | JurisHand | [9] |
| "A inteligência artificial não errou, foi o advogado que não revisou" | Responsabilidade (artigo) | ConJur | [11] |

Ganchos de anúncios pagos e vídeos: não encontrado (veja as limitações).

## Ângulos de dor
- **Citação falsa em peça assinada:** o TSE multou um advogado em cinco salários mínimos por julgados inexistentes criados com IA [12]. **[O]**
- **Texto convincente, porém errado:** "Com a IA, o texto sai perfeito, fluido, convincente, mas potencialmente inventado." [11] **[O]**
- **Comando que ninguém vê na página:** no caso do STJ, um trecho estava na mesma cor da barra do rodapé [1]. **[O]**
- **Saber o fato e não saber o artigo.** **[I]** É coerente com a busca por dúvidas vagas divulgada pelo JurisHand **[B]**.

## Ângulos de desejo
- Ganhar tempo na redação [5]. **[O]**
- Começar sem risco, com plano grátis, teste ou garantia [5][6]. **[O]**
- Usar IA com tranquilidade, sabendo o que conferir. **[I]**

## Promessas e provas
| Quem | Prova apresentada |
|---|---|
| Jurídico AI | Depoimentos; nota 9/10 no Reclame Aqui (dados de 21/08/2026) |
| ChatADV | "+200 Mil Advogados Satisfeitos", depoimentos e logos de OABs |
| JurisHand | 4,8 de 5 com 2,5 mil avaliações |
| Locus.IA | Teste próprio com 58 PDFs reais; admite que "não é garantia contra qualquer ataque" |
| AG-Juris | Nenhum depoimento ou métrica encontrado |

São declarações dos fornecedores, sem verificação independente.

## Ofertas ativas
- **ChatADV:** "65% OFF", 7 dias de garantia, teste grátis sem cartão. CTAs: "TESTE GRÁTIS" e "QUERO O DESCONTO".
- **Jurídico AI:** plano grátis (1 caso, 1 documento, 10 usos de chat e jurisprudência). CTA: "Começar grátis, sem cartão".
- **Jusbrasil:** primeiro mês a R$ 1,90 **[B]**.
- **Locus.IA:** 7 dias de garantia. CTA: "Testar sem risco".

## Saturado no nicho
- "Agentes de IA trabalhando por você" e economia genérica de tempo.
- Desconto alto com preço riscado.
- Medo de multa sem explicar o que fazer. **[I]**

## Lacunas e oportunidades
1. **Conferência como método:** poucos mostram o passo a passo de plano, fonte e revisão. **[I]**
2. **Busca pelo fato + texto da lei + fonte oficial**, unindo Vade Mecum e ferramentas de escritório em uma assinatura. **[I]**
3. **Honestidade sobre a injeção de prompt:** aviso integrado à análise, sem prometer detecção total e sem se comparar aos detectores dedicados. **[I]**

## Limitações da pesquisa
- Jusbrasil (Jus IA) e LegJur bloquearam a leitura; os dados do Jusbrasil vêm do resumo da busca.
- Bibliotecas de anúncios da Meta e do TikTok não foram consultadas: ganchos de anúncios ativos precisam de coleta manual.
- As fontes divergem sobre quem desenvolveu a ferramenta da OAB; podem ser duas ferramentas distintas.
- O texto integral da Recomendação 001/2024 da OAB não pôde ser lido.

## Fontes
1. [STJ, 20/10/2026](https://www.stj.jus.br/sites/portalp/Paginas/Comunicacao/Noticias/2026/20102026-Novo-caso-de-prompt-injection-STJ-multa-advogados-em-R--20-mil-por-ato-contra-a-dignidade-da-Justica.aspx)
2. [Rota Jurídica, 30/06/2026 (OAB e Jusbrasil)](https://www.rotajuridica.com.br/?p=175380)
3. [Jornal Opção, 14/07/2026 (OAB e Forlex)](https://www.jornalopcao.com.br/tecnologia/oab-lanca-ferramenta-gratuita-para-proteger-advogados-de-ataques-ocultos-em-documentos-juridicos-veja-como-acessar-846965/)
4. [Debit, detector](https://www.debit.com.br/detector-prompt-injection)
5. [Jurídico AI, planos](https://juridico.ai/planos-valores/)
6. [ChatADV](https://chatadv.com.br/)
7. [Jusbrasil, planos](https://jusbrasil.com.br/pro) (não aberta)
8. [Locus.IA, prompt injection](https://ialocus.com.br/blog/post-protecao-prompt-injection-locus-2026.html)
9. [JurisHand, App Store](https://apps.apple.com/BR/app/id1484436552)
10. [Vade Mecum Direito Brasil, App Store](https://apps.apple.com/BR/app/id1413642125)
11. [ConJur, 10/06/2026](https://www.conjur.com.br/2026-jun-10/a-inteligencia-artificial-nao-errou-foi-o-advogado-que-nao-revisou/)
12. [Migalhas, 02/11/2025](https://www.migalhas.com.br/quentes/443562/tse-multa-advogado-por-usar-julgados-inexistentes-criados-com-ia)
