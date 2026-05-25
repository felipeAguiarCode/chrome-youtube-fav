<div align="center">

<img src="icons/icon128.png" alt="YouTube Favs" width="96" height="96" />

# YouTube Favs

**Organize seus canais favoritos do YouTube em pastas, com carrosséis estilo Netflix — direto no side panel do Chrome.**

[![Chrome Web Store](https://img.shields.io/badge/Chrome%20Web%20Store-em%20breve-FF0000?style=for-the-badge&logo=googlechrome&logoColor=white)](#instalação)
[![Manifest V3](https://img.shields.io/badge/Manifest-V3-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://developer.chrome.com/docs/extensions/mv3/intro/)
[![License: MIT](https://img.shields.io/badge/License-MIT-22c55e?style=for-the-badge)](LICENSE)

![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![No Build](https://img.shields.io/badge/build-zero%20config-lightgrey?style=flat-square)
![No Tracking](https://img.shields.io/badge/tracking-none-22c55e?style=flat-square)
![PT--BR](https://img.shields.io/badge/i18n-pt--BR-009c3b?style=flat-square)

`#chrome-extension` `#youtube` `#side-panel` `#manifest-v3` `#vanilla-js` `#productivity`

<br />

<img src=".github/preview/preview.png" alt="Preview do YouTube Favs" width="520" />

</div>

---

## Sobre

**YouTube Favs** é uma extensão para o Google Chrome que abre um side panel ao lado da página do YouTube (ou de qualquer site) com seus canais favoritos organizados em **pastas temáticas** e renderizados em **carrosséis horizontais estilo Netflix**. Foi feita para quem segue muita gente e quer um acesso rápido — sem depender da página de "Inscrições" do YouTube e sem perder o canal naquela lista infinita.

Sem login. Sem rastreio. Sem servidor. Tudo fica salvo localmente no seu navegador.

---

## Recursos

- **Pastas customizáveis** — agrupe canais por tema (Programação, Culinária, Música…).
- **Carrosséis estilo Netflix** — navegação horizontal com setas laterais sempre visíveis e scroll suave.
- **Avatares automáticos** — extraídos da página do canal e cacheados por 7 dias.
- **Modo edição em tabs** — adicione canais ou pastas em formulários separados, um por vez.
- **Pastas colapsáveis** — clique no título para recolher/expandir; botões **Expandir tudo** e **Recolher tudo** no topo.
- **Drag & drop** — reordene pastas entre si e canais dentro de cada pasta.
- **Import / export JSON** — leve sua lista para outro computador ou faça backup.
- **Tema claro / escuro** — alterna com um clique e respeita o tema escolhido.
- **Side panel nativo** — abre com o ícone da extensão e continua aberto enquanto você navega.

---

## Preview

<div align="center">

<img src=".github/preview/full_desktop.png" alt="YouTube Favs em uso ao lado do YouTube" width="820" />

*O side panel ancorado à direita da página inicial do YouTube.*

</div>

---

## Instalação

### Chrome Web Store

> Em breve.

### Instalação manual (modo desenvolvedor)

1. Baixe ou clone este repositório.
2. Abra `chrome://extensions` no Google Chrome.
3. Ative o **Modo do desenvolvedor** (canto superior direito).
4. Clique em **Carregar sem compactação** e selecione a pasta do projeto.
5. Clique no ícone da extensão na barra de ferramentas para abrir o side panel.

> Após mudanças no código, recarregue a extensão na página `chrome://extensions` e feche/abra o side panel novamente.

---

## Como usar

| Ação | Como fazer |
| --- | --- |
| **Abrir um canal** | Clique no card. |
| **Recolher uma pasta** | Clique no nome da pasta ou no chevron à direita. |
| **Expandir / Recolher tudo** | Use os botões no topo da lista. |
| **Entrar em modo edição** | Clique no ícone de engrenagem no header. |
| **Adicionar canal** | Modo edição → aba **Adicionar canal** → URL + nome + pasta. |
| **Adicionar pasta** | Modo edição → aba **Adicionar pasta** → nome. |
| **Remover canal** | Modo edição → botão `×` no canto do card. |
| **Remover pasta** | Modo edição → ícone de lixeira ao lado do nome da pasta. |
| **Reordenar** | Arraste o header da pasta ou um card (dentro da própria pasta). |
| **Exportar / importar** | Ícone de documento → **Baixar lista** ou **Upload de lista**. |
| **Alternar tema** | Ícone de sol/lua no header. |

---

## Permissões e privacidade

A extensão pede apenas o estritamente necessário:

| Permissão | Por quê |
| --- | --- |
| `sidePanel` | Renderizar a UI no painel lateral nativo do Chrome. |
| `storage` | Salvar suas pastas, canais e cache de thumbnails localmente. |
| `tabs` | Abrir o canal selecionado em uma nova aba. |
| `host_permissions: youtube.com` | Baixar o avatar do canal a partir da página pública dele. |

**Sem coleta de dados.** Nenhuma informação é enviada para servidores externos. Nenhum login. Nenhum tracking. Todo o estado vive em `chrome.storage.local` no seu próprio navegador.

---

## Stack técnica

- **Chrome Extensions Manifest V3**
- **Vanilla JavaScript** (ES modules, sem framework)
- **HTML5 / CSS3** com `<template>` para os componentes
- **`chrome.storage.local`** como única fonte da verdade
- **Sem build step, sem package manager, sem dependências de runtime**

---

## Estrutura do projeto

```
yt-fav/
├── manifest.json          # Manifest V3
├── background.js          # Service worker (abre o side panel ao clicar no ícone)
├── index.html             # Markup do side panel
├── styles.css             # Estilos
├── scripts.js             # Lógica (ES module)
├── theme-init.js          # Aplica o tema antes do paint
├── data/
│   └── channels.json      # Seed inicial (usado só na primeira execução)
├── icons/                 # 16 / 48 / 128 px
└── .github/preview/       # Imagens de divulgação
```

---

## Desenvolvimento

Sem dependências, sem build, sem testes. Edite os arquivos, recarregue a extensão e feche/abra o side panel para ver as mudanças.

Para resetar o estado durante o desenvolvimento e recarregar o seed de `data/channels.json`:

1. `chrome://extensions` → clique em **service worker** (inspecionar).
2. Aba **Application** → **Storage** → **Extension storage** → limpe.
3. Recarregue a extensão.

---

## Roadmap

- [ ] Mover canais entre pastas
- [ ] Busca rápida por canal
- [ ] Renomear pasta inline
- [ ] Atalhos de teclado
- [ ] Publicação na Chrome Web Store

---

## Licença

Distribuído sob a licença MIT. Veja [`LICENSE`](LICENSE) para detalhes.

---

<div align="center">

Feito com cuidado por <a href="https://github.com/felipeAguiarCode">@felipeAguiarCode</a>

</div>
