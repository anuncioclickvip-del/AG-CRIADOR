# Revisão Final: oferta-airfryer
Data: 2026-12-13 | Parecer: **REPROVADO** (ainda não publicar)

## Resumo
A página funciona, identifica a publicidade e não inventa preço, nota, desconto ou ficha técnica. Há **um bloqueador**: não foi possível confirmar se o link de afiliado leva a uma air fryer Oster disponível. O usuário resolve isso abrindo o link.

Os textos, a página e esta revisão foram feitos pelo mesmo assistente. Recomenda-se uma leitura humana independente.

## Escopo
| Entregável | Situação |
|---|---|
| `02-estrategia.md` | Revisado |
| `05-copy-pagina.md` | Revisado |
| `pagina/` (HTML, CSS, JS, SVG) | Revisado e aberto em navegador em 360, 768 e 1280 px |
| `01-espiao.md`, `03-ads-copy.md`, `12-tracking.md` e demais | Não existem |

## Problemas encontrados
| # | Nível | Arquivo | Trecho | Motivo | Correção |
|---|---|---|---|---|---|
| 1 | **Bloqueador** | `pagina/index.html` | `https://mercadolivre.com/sec/2NXE8AU` | O Mercado Livre bloqueou a verificação automática (403). Produto, modelo e disponibilidade não foram confirmados. O link vem do cadastro do bot do usuário | Usuário abrir o link, confirmar que é uma air fryer Oster ativa e que a comissão é da conta dele; se preciso, gerar outro link |
| 2 | Importante | `05-copy-pagina.md` | "Status: aguardando aprovação" | A página foi construída antes da aprovação da copy, por causa do teste completo | Usuário aprovar ou pedir ajustes |
| 3 | Importante | Projeto | Sem `12-tracking.md` | Cliques no botão não são medidos | Rodar `/especialista-tracking oferta-airfryer` antes de divulgar |
| 4 | Importante | Projeto | Regras de afiliados | O texto oficial do Mercado Livre não pôde ser aberto; só foi visto o resumo da busca | Usuário conferir as regras no painel de afiliados, principalmente sobre anúncios pagos |
| 5 | Sugestão | `pagina/index.html` | Sem `og:image` nem endereço canônico | O link compartilhado aparece sem imagem | Criar a arte com `/designer-criativos` e definir o endereço final |
| 6 | Sugestão | `pagina/index.html` | Ilustração própria | Uma foto real pode ajudar na decisão | Usar foto somente com autorização |
| 7 | Sugestão | `02-estrategia.md` | Sem relatório do Espião | A base de mercado é limitada | Rodar `/espiao oferta-airfryer` |

## Riscos por plataforma
| Plataforma | Risco | Motivo | Fonte |
|---|---|---|---|
| Mercado Livre Afiliados | Alto, se houver anúncio pago em buscador | Publicidade paga em buscadores e formatos como Google Ads e YouTube Ads aparece como proibida | [Boas práticas](https://www.mercadolivre.com.br/l/boas-praticas-links), vista só no resumo da busca, 2026-12-13 |
| Amazon Associados | Não se aplica hoje | Não há link da Amazon. Se incluir, há restrições para exibir preços, imagens e avaliações e para usar encurtadores | [Políticas](https://associados.amazon.com.br/help/operating/policies), leitura parcial, 2026-12-13 |
| Meta e TikTok | Não verificado | Não há anúncio nesta entrega | – |

O parecer não garante aprovação pelas plataformas nem substitui orientação jurídica.

## Checklist de aprovação final
- [x] Marca: visual escuro com `#DAA520` e `#FFD700` (o tom do AnuncioClickVip ainda não foi definido)
- [x] Promessa e condições iguais na estratégia, na copy e na página
- [x] Ortografia e clareza
- [x] Nenhum campo a preencher
- [ ] Links, CTAs e UTMs (privacidade abre; link de afiliado não confirmado)
- [x] Nenhuma prova ou depoimento inventado
- [ ] Políticas das plataformas
- [x] Publicidade identificada no topo e no rodapé; a página não coleta dados
- [x] Direitos de uso: ilustração própria e fontes do sistema, sem logos de terceiros
- [ ] Tracking validado
- [ ] Aprovação final do usuário

**Testes feitos:** sem rolagem horizontal e sem erros nos três tamanhos; contador funciona com clique e teclado; textos da página iguais aos da copy.

## Não verificado
- Destino do link de afiliado, preço, modelo, voltagem, vendedor e garantia.
- Exibição em celular real e em navegadores além do Chromium.
- Regras completas do Mercado Livre Afiliados.

## Histórico de revisões
| Data | Parecer | Observação |
|---|---|---|
| 2026-12-13 | REPROVADO | Primeira revisão: 1 bloqueador, 3 importantes e 3 sugestões |
