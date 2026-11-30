# Portfólio · Arthur Saraiva

Site pessoal publicado em **https://arthurcoding.github.io**.

Infraestrutura, redes e segurança da informação. HTML, CSS e JavaScript puros, sem dependências nem build.

## Como atualizar

Todo o conteúdo fica em `data.js`: perfil, áreas, projetos, experiências, formação, certificações, mapa de rede e seção de IA. Para mudar um texto ou adicionar um projeto, edite só esse arquivo e faça o commit. O GitHub Pages publica a nova versão em 1 a 2 minutos.

| Arquivo | Função |
|---|---|
| `index.html` | Estrutura da página e metadados de compartilhamento |
| `styles.css` | Visual, temas claro/escuro e animações |
| `data.js` | Conteúdo |
| `main.js` | Monta a página a partir do `data.js` (cartões, detalhe de projeto, linha do tempo, mapa) |
| `curriculo-arthur-saraiva.pdf` | Currículo público (sem telefone) |
| `og.png` | Imagem de prévia do link (1200×630) |

Cada projeto tem link próprio: `https://arthurcoding.github.io/#projeto-<id>` (ex.: `#projeto-netconfig-pro`).

## Referências de design (nov/2026)

| Usado | De onde | Por quê |
|---|---|---|
| Topo com botão de currículo, hero com cargo grande e dois botões, faixa de áreas, projetos em cartões com detalhe, linha do tempo | marcosbb.com | Estrutura clara para recrutador |
| Paleta monocromática, faixa invertida no lugar da cor | Identidade do Arthur | Preferência por preto; a identidade vence a referência |
| Mapa de rede interativo e seção de IA | Versões anteriores deste site | Diferenciais do perfil |

Descartado: paleta turquesa da referência, versão em inglês (por enquanto) e formulário de contato (sem servidor no GitHub Pages). Land-book e Dribbble não abriram para leitura automática.

Revisões de lançamento em `docs/revisoes/`.
