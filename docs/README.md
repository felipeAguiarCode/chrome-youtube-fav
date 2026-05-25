# Docs — Chrome Web Store

Tudo que você precisa para preencher a **Página "Detalhes do app"** (e o que vem depois — aba Privacidade) da Chrome Web Store.

## Mapa dos arquivos

| Arquivo | Para que serve |
| --- | --- |
| [`store-listing.md`](store-listing.md) | Visão geral com todos os campos e o que colar em cada um |
| [`descricao.md`](descricao.md) | Texto completo do campo **Descrição** (≤ 16.000 caracteres) |
| [`resumo.md`](resumo.md) | Texto do campo **Resumo do pacote** (≤ 132 caracteres) |
| [`categoria-e-idioma.md`](categoria-e-idioma.md) | Sugestões para os campos **Categoria** e **Idioma** |
| [`permissoes.md`](permissoes.md) | Justificativas exigidas na aba **Privacidade** (uma por permissão) |
| [`politica-de-privacidade.md`](politica-de-privacidade.md) | Texto pronto da Política de Privacidade — precisa ser hospedado em uma URL pública |
| [`screenshots.md`](screenshots.md) | Como gerar os prints 1280x800 PNG **sem canal alfa** |

## Ordem sugerida

1. Cole o **Resumo**, a **Descrição**, escolha **Categoria** e **Idioma**.
2. Suba o ícone da Store (use [`../icons/icon128.png`](../icons/icon128.png)).
3. Gere e suba os **prints** seguindo [`screenshots.md`](screenshots.md).
4. Vá para a aba **Privacidade**:
   - Cole o **Uso único** (campo "Finalidade") — está em [`store-listing.md`](store-listing.md).
   - Cole as **justificativas de permissão** — estão em [`permissoes.md`](permissoes.md).
   - Hospede a **Política de Privacidade** ([`politica-de-privacidade.md`](politica-de-privacidade.md)) e cole a URL.
   - Marque "não coleto dados de usuários" nas declarações.
5. Envie para revisão.
