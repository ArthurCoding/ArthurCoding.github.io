# Revisão de lançamento — portfólio (30/11/2026)

**Parecer: lançar.** Site estático sem login, banco ou formulário; o fluxo principal (recrutador entende o perfil, abre um projeto e chega ao contato ou ao currículo) funciona em celular, tablet e computador, nos dois temas, sem erros no console.

## Fluxo principal
Visitante abre o site → lê o hero → abre o detalhe de um projeto (também pelo link `#projeto-<id>`) → baixa o currículo ou copia o e-mail. Testado com Playwright em 1280×860 (escuro), 820×1000 (escuro) e 390×844 (claro), arquivos locais.

## Achados e correções
| Prioridade | Problema | Impacto | Arquivo | Alteração | Evidência | Estado |
|---|---|---|---|---|---|---|
| Alta | Telefone e LinkedIn antigo no currículo que seria público | Telefone exposto a robôs; link levaria a outro perfil | curriculo-arthur-saraiva.pdf | PDF gerado sem telefone e com o LinkedIn correto | pdftotext sem ocorrência do número | Corrigido |
| Média | Texto auxiliar com contraste 3,3–3,9:1 | Difícil de ler para parte das pessoas | styles.css (--faint) | Cinza ajustado nos dois temas | 4,8–5,9:1 calculado | Corrigido |
| Média | Sem imagem de prévia, ícone e 404 próprios | Link sem imagem no LinkedIn/WhatsApp; 404 genérico | og.png, favicon.svg, 404.html, index.html | Criados e ligados no head | Renderizados localmente | Corrigido |
| Baixa | Sem robots.txt e sitemap | Indexação mais lenta | robots.txt, sitemap.xml | Criados | Arquivos presentes | Corrigido |
| Baixa | Página vazia sem JavaScript | Visitante sem JS não vê nada | index.html | `<noscript>` com contato e currículo | Marcação presente | Corrigido |

## Não verificado
- Prévia real no LinkedIn: conferir em https://www.linkedin.com/post-inspector/ depois da publicação.
- Fontes do Google: bloqueadas no ambiente de teste; conferir no site publicado.

## Privacidade
Sem analytics, cookies ou rastreadores. O tema escolhido fica no `localStorage` do navegador. As fontes vêm do Google Fonts (o navegador do visitante faz a requisição ao Google).
