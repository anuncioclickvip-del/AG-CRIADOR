# Revisão Final: ag-juris
Data: 2026-12-13 | Parecer: **REPROVADO** (ainda não publicar)

## Resumo
Os textos estão coerentes entre si e não prometem resultado em processos. O parecer é negativo por causa de **três bloqueadores**: a detecção de injeção não foi testada, o site se contradiz sobre a natureza do serviço, e o vídeo ainda tem uma cena a gravar.

O ângulo B ("Conte o fato") é o mais próximo de ir ao ar: depende da correção do site, da medição e da aprovação do usuário, mas não do teste de injeção.

Observação: os textos e esta revisão foram feitos pelo mesmo assistente. Recomenda-se uma leitura humana independente, de preferência por advogado.

## Escopo
| Entregável | Situação |
|---|---|
| `01-espiao.md` | Revisado |
| `02-estrategia.md` | Revisado |
| `03-ads-copy.md` | Revisado |
| `04-roteiro-video.md` | Revisado; duração medida em narração de teste (37,8 s) |
| Site agjuris.com.br | Revisado só nos textos e na medição, como página de destino |
| `05-copy-pagina.md`, `06-followup.md`, `07-audio/`, `08-video/`, `09-criativos/`, `10-social/`, `11-trafego.md`, `12-tracking.md` | Não existem |

## Problemas encontrados
| # | Nível | Arquivo | Trecho | Motivo | Correção |
|---|---|---|---|---|---|
| 1 | **Bloqueador** | `03-ads-copy.md` (ângulo A) e `04-roteiro-video.md` (cenas 4 e 5) | "ela avisa e mostra o trecho" | O recurso depende de instrução dada à IA e nunca foi testado aqui. Sem teste, a afirmação não tem prova | Testar ao menos 10 PDFs fictícios (texto branco, letra minúscula, rodapé, metadados) e 5 limpos; registrar acertos, falhas e alarmes falsos. Se falhar, retirar o ângulo A |
| 2 | Sugestão | Site | "seu acesso ilimitado será liberado" e "de forma ilimitada" | Contradiz o limite de 8 consultas por dia. Corrigido em 2026-12-13: os textos estão no código, mas ocultos no fluxo atual; o risco é voltarem a aparecer | "seu acesso ao Plano Profissional será liberado (até 8 consultas por dia)" |
| 3 | **Bloqueador** | Site | "Consultoria jurídica com IA" (descrições e imagem de compartilhamento) e "NÃO presta consultoria jurídica" (Termos) | O mesmo site afirma e nega o serviço | Nas descrições: "Pesquisa jurídica com IA" |
| 4 | **Bloqueador** | `04-roteiro-video.md`, cena 5 | "[PREENCHER: gravar após o teste]" | Falta a prova visual principal | Gravar o alerta real com documento fictício; não simular a tela |
| 5 | Sugestão | Site | "Seu período de teste de 48 horas expirou" | Não há teste. Corrigido em 2026-12-13: o aviso existe no código, mas nenhuma rotina atual o exibe | Trocar por texto neutro |
| 6 | Importante | Site | "Este app detecta Prompt Injection" | Afirmação categórica, sem limite | "Avisa quando a IA identifica possíveis comandos ocultos. Não substitui a conferência do documento." |
| 7 | Importante | Site | `AGJ_GA_ID = 'G-XXXXXXXXXX'` | Google Analytics não configurado; não foram encontrados GTM nem pixels da Meta e do TikTok. O investimento não seria medido | Rodar `/especialista-tracking ag-juris` e validar antes de anunciar |
| 8 | Importante | `03-ads-copy.md`, Meta A, texto curto | "ela avisa e mostra o trecho." | A versão curta omite o limite citado na longa | Acrescentar: "Nenhuma verificação pega tudo: revise sempre." |
| 9 | Resolvido | `cerebro/marca.md` | Tom de voz | Estava sem definição | Usuário aprovou "sóbrio e direto" em 2026-12-13 |
| 10 | Importante | `03-ads-copy.md`, ângulo B | "fontes oficiais" | Não foi testado se o link leva ao dispositivo correto | Testar 10 buscas, por fato e por lei, e conferir os links |
| 11 | Sugestão | `03-ads-copy.md`, gancho 8 | "Peça pronta sem plano é retrabalho." | Generalização | "Peça sem plano pode virar retrabalho." |
| 12 | Sugestão | `04-roteiro-video.md` | 38 s | Longo para anúncio de público frio | Testar versão de cerca de 25 s sem a cena 3 |
| 13 | Sugestão | `02-estrategia.md` | Plano anual de R$ 599,88 | Não tem vantagem sobre o mensal | Definir desconto ou não destacar |

Os itens do site são apontamentos: o projeto AG-Juris não foi alterado.

## Riscos por plataforma
| Plataforma | Risco | Motivo | Fonte |
|---|---|---|---|
| Meta | Baixo nos textos | Não afirmam nem insinuam atributos pessoais do leitor | [Atributos pessoais](https://transparency.meta.com/policies/ad-standards/objectionable-content/privacy-violations-personal-attributes/), 2026-12-13 |
| Meta | Médio na página | A contradição sobre a natureza do serviço pode ser tratada como prática enganosa | [Práticas comerciais](https://transparency.meta.com/policies/ad-standards/fraud-scams/unacceptable-business-practices/) (só a visão geral foi lida), 2026-12-13 |
| TikTok | Médio | Proíbe divergência entre anúncio e página, termos absolutos e falta de avisos; exige identificar conteúdo de IA | [Conteúdo enganoso](https://ads.tiktok.com/help/article/tiktok-ads-policy-misleading-and-false-content), 2026-12-13 |
| OAB | Baixo, com atenção | O Provimento 205/2021 trata da publicidade da advocacia. O AG-Juris é software, mas advogados que o divulgarem devem observar as regras | [Provimento 205/2021](https://www.oab.org.br/leisnormas/legislacao/provimentos/205-2021), 2026-12-13 |

A decisão final é das plataformas. Este parecer não substitui orientação jurídica.

## Checklist de aprovação final
- [x] Marca e tom (aprovados pelo usuário em 2026-12-13)
- [ ] Promessa, preço e garantia iguais em todas as peças (as peças batem; falta limpar os textos ocultos do site)
- [x] Ortografia e clareza dos quatro arquivos
- [ ] Nenhum campo a preencher (falta a cena 5)
- [ ] Links, CTAs e UTMs (os 3 links abrem; a captura das UTMs não é medida)
- [ ] Provas e depoimentos comprováveis (caso do STJ confirmado em fonte oficial; recurso não testado)
- [ ] Políticas das plataformas
- [ ] Publicidade identificada e LGPD
- [ ] Direitos de uso (imagens, trilha e fontes ainda não definidas)
- [ ] Tracking validado
- [ ] Aprovação final do usuário

## Não verificado
- Funcionamento do AG-Juris com login: detecção, respostas, fontes e pagamento.
- Som e pronúncia da narração.
- Lista detalhada de práticas proibidas da Meta e políticas do Instagram orgânico.
- Texto integral da Recomendação 001/2024 da OAB.
- Dados do Jusbrasil no relatório do Espião, vistos só no resumo da busca.
- Link e situação do perfil @agjuris.

## Histórico de revisões
| Data | Parecer | Observação |
|---|---|---|
| 2026-12-13 | REPROVADO | Primeira revisão: 4 bloqueadores, 6 importantes e 3 sugestões |
| 2026-12-13 | REPROVADO | Itens 2 e 5 rebaixados após leitura do código; item 9 resolvido. Restam 3 bloqueadores, 4 importantes e 5 sugestões |
