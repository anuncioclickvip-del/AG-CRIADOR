# Marca: AG-Criador

Base de identidade lida por todos os agentes antes de criar, pesquisar ou planejar.
Campos marcados com **(a definir)** ainda não foram confirmados pelo usuário: não os preencha por suposição, pergunte.

## O que é o AG-Criador
Agência local de criação que atende os projetos do próprio usuário: pesquisa de mercado, estratégia de oferta, copies, páginas e vídeos verticais.

## Projetos atendidos

| Projeto | O que é | Público | Tom de voz |
|---|---|---|---|
| **AG-Juris** | IA jurídica: consultoria jurídica, análise de jurisprudência do STF e STJ, gerador de petições e minutas | Advogados | Sóbrio e direto |
| **AnuncioClickVip** | Vitrine VIP de ofertas selecionadas e veículos, com curadoria | (a definir) | (a definir) |
| **VIP SHOP** | Shopping online para comprar e vender veículos, celulares, eletrodomésticos e outros produtos | (a definir) | (a definir) |
| **Ofertas de afiliado** | Produtos de terceiros divulgados por comissão; cada oferta vira um projeto próprio | Definido por oferta | Definido por oferta |

## Diretriz visual padrão (vídeos e páginas)
- Tema escuro com alto contraste: fundo escuro e texto claro, legível no celular.
- Detalhes em dourado: `#DAA520` (principal) e `#FFD700` (brilho e destaque).
- Usar o dourado em palavras-chave, botões, linhas e ícones, não em textos longos.
- Se um projeto já tiver identidade própria, confirmar com o usuário qual delas usar.

## Diretriz de fluxo
Aproveitar as ferramentas locais que já existem, em vez de criar novas:

| Etapa | Ferramenta | Onde está (fora desta pasta) |
|---|---|---|
| Narração | edge-tts | `AutomacaoVideoAG/1-criador-conteudo` |
| Vídeo vertical 9:16 | Remotion, 1080x1920 | `AutomacaoVideoAG/2-app-edicao` |
| Publicação no Instagram | Playwright com cookies/perfil local | `AutomacaoVideoAG/3-app-publicador` |

- Usar esses scripts como estão. **Nunca alterar, mover nem apagar** scripts externos prontos.
- Se for preciso adaptar algo, criar uma cópia em `projetos/<nome-do-projeto>/`.
- Nunca copiar cookies, perfis de navegador, senhas ou tokens para esta pasta.
- Publicar somente depois da aprovação do usuário.

## Limites de comunicação
- Não inventar depoimentos, números, resultados, preços ou escassez.
- AG-Juris: não prometer resultado em processos nem substituição do advogado.
- Afiliados: usar somente promessas que o produtor da oferta sustente e identificar a publicidade.
