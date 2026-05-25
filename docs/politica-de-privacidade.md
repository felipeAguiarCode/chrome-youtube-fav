# Política de Privacidade — YouTube Favs

> A Chrome Web Store exige que esse texto fique disponível em uma **URL pública**. Sugestões de hospedagem ao final do arquivo. Não basta deixar no GitHub como código-fonte; tem que ser uma página renderizada (Pages, Gist, etc.).

---

**Última atualização:** 2026-05-25

A extensão **YouTube Favs** ("a extensão") foi desenvolvida com foco em privacidade. Este documento descreve, de forma transparente, quais dados são tratados e como.

## 1. Coleta de dados pessoais

A extensão **não coleta, não armazena em servidores remotos e não compartilha** qualquer dado pessoal ou de identificação do usuário. Não há login, cadastro, telemetria, analytics, identificadores publicitários nem qualquer forma de rastreamento.

## 2. Armazenamento local

A extensão armazena, exclusivamente no navegador do próprio usuário (via `chrome.storage.local`):

- A lista de pastas criadas pelo usuário.
- A lista de canais adicionados, com nome e URL informados pelo usuário.
- A preferência de tema (claro / escuro).
- Um cache de avatares dos canais com tempo de vida de 7 dias.

Esses dados nunca saem do navegador do usuário. Não há servidores controlados pelo desenvolvedor que recebam ou processem essas informações.

## 3. Requisições de rede

A extensão faz **uma única classe de requisição de rede**: ao adicionar um canal pela primeira vez (e ao renovar o cache a cada 7 dias), a extensão acessa a página pública daquele canal em `https://www.youtube.com/` para ler a meta tag `og:image` e obter a URL do avatar. Essa requisição é feita pelo próprio navegador do usuário, com os mesmos cookies e contexto de uma visita normal à página do YouTube. Nenhum dado adicional é coletado nessa requisição.

## 4. Compartilhamento com terceiros

A extensão **não compartilha** qualquer dado com terceiros, parceiros comerciais, anunciantes ou serviços de analytics. Não há SDK de terceiros embutido.

## 5. Venda de dados

A extensão **não vende** dados de usuários. Não há, na prática, dados de usuários para vender — porque nada é coletado.

## 6. Cookies

A extensão **não cria, lê ou modifica cookies**.

## 7. Crianças

A extensão não é direcionada a crianças menores de 13 anos. Como não há coleta de dados, não há tratamento específico aplicável.

## 8. Export / import

A funcionalidade de exportar e importar a lista de canais gera ou consome um arquivo JSON **local**, escolhido manualmente pelo usuário. Esse arquivo nunca é enviado a qualquer servidor pela extensão.

## 9. Alterações nesta política

Caso esta política seja atualizada, a nova versão será publicada nesta mesma URL e a data de "Última atualização" no topo será revisada.

## 10. Contato

Para dúvidas, sugestões ou solicitações relacionadas a esta política, abra uma issue em:
https://github.com/felipeAguiarCode/chrome-youtube-fav/issues

---

## Como hospedar este texto (passo-a-passo)

A Chrome Web Store pede a **URL** dessa política, não o texto. Opções, da mais simples à mais customizada:

### Opção A — GitHub Pages a partir deste repositório (recomendado)

1. Renomeie / copie este arquivo para `docs/privacy.md`.
2. Vá em `Settings → Pages` do repositório `chrome-youtube-fav` no GitHub.
3. Em **Source**, escolha `Deploy from a branch`.
4. Em **Branch**, selecione `main` e a pasta `/docs`. Salve.
5. Aguarde 1–2 minutos. A página fica disponível em:
   `https://felipeaguiarcode.github.io/chrome-youtube-fav/privacy.html`
   *(o GitHub renderiza `.md` como HTML)*
6. Cole essa URL no campo "Política de privacidade" da Web Store.

### Opção B — Gist público

1. Acesse https://gist.github.com/
2. Cole o conteúdo desta política em um gist público com o nome `privacy.md`.
3. Use a URL `https://gist.github.com/felipeAguiarCode/<id-do-gist>` no campo da Web Store.

### Opção C — Página estática própria

Se você já tem um site, basta publicar essa página em um caminho fixo e usar essa URL.
