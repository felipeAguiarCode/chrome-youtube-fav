# Descrição (campo "Descrição*", ≤ 16.000 caracteres)

Cole o texto abaixo **a partir da linha do título** (não copie este cabeçalho).

---

**YouTube Favs** organiza seus canais favoritos do YouTube em pastas temáticas e os exibe em carrosséis horizontais estilo Netflix, direto no side panel do Chrome. Acesso rápido aos canais que você realmente acompanha — sem precisar caçar na lista infinita de "Inscrições".

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

✨ POR QUE USAR

A página de Inscrições do YouTube é uma lista vertical gigante, sem agrupamento por tema. Se você segue 20, 50 ou 200 canais, encontrar o canal certo na hora certa vira garimpo.

O YouTube Favs resolve isso com três ideias simples:

• Pastas temáticas que você cria do seu jeito (Programação, Culinária, Música, Notícias…).
• Carrosséis horizontais que mostram os avatares dos canais como um catálogo.
• Side panel nativo do Chrome, sempre à mão enquanto você navega — em qualquer site.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎯 RECURSOS

📁 Pastas customizáveis
Crie quantas pastas quiser, com os nomes que fizerem sentido para você.

🎠 Carrosséis estilo Netflix
Navegação horizontal com setas laterais sempre visíveis e scroll suave dentro de cada pasta.

🖼️ Avatares automáticos
A extensão busca o avatar de cada canal direto na página pública do YouTube e mantém um cache local de 7 dias para não bater no servidor toda hora. Enquanto carrega, mostra um placeholder com a inicial do canal — a interface nunca trava esperando rede.

✏️ Modo edição
Um clique na engrenagem abre o modo edição: adicione canais (URL + nome + pasta), crie pastas novas, remova com um toque e arraste para reordenar.

🔼🔽 Drag & drop
Reordene pastas entre si e canais dentro de cada pasta arrastando.

📦 Pastas colapsáveis
Clique no nome da pasta para recolher/expandir. Há também botões "Expandir tudo" e "Recolher tudo" no topo.

💾 Import / export JSON
Baixe sua lista em um arquivo JSON e restaure depois — ótimo para migrar de máquina ou fazer backup.

🌗 Tema claro / escuro
Alterna com um clique e respeita sua escolha entre sessões.

🪟 Side panel nativo
Abre com um clique no ícone da extensão e continua aberto enquanto você navega entre abas.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🔒 PRIVACIDADE

• Sem login.
• Sem rastreio.
• Sem servidor.
• Sem coleta de dados.

Todo o estado da extensão — suas pastas, seus canais, suas preferências — vive em `chrome.storage.local`, no seu próprio navegador. Nada é enviado para servidores externos. A única requisição de rede que a extensão faz é à página pública de cada canal do YouTube, para extrair o avatar do canal a partir da meta tag `og:image`.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🔧 PERMISSÕES — POR QUE CADA UMA

• Side panel — para renderizar a interface no painel lateral nativo do Chrome.
• Storage — para salvar suas pastas, canais e o cache de avatares localmente.
• Tabs — para abrir o canal escolhido em uma nova aba quando você clica no card.
• Acesso a youtube.com — para baixar o avatar público do canal (e só isso).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🧰 STACK TÉCNICA

• Chrome Extensions Manifest V3
• Vanilla JavaScript, HTML5 e CSS3
• Zero dependências, zero build step
• Código aberto sob licença MIT

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🚀 COMO USAR

1. Instale a extensão.
2. Clique no ícone do YouTube Favs na barra de extensões — o side panel abre.
3. A primeira execução já vem com algumas pastas e canais de exemplo, para você ver o formato.
4. Clique na engrenagem para entrar no modo edição.
5. Adicione seus canais (cole a URL do canal, dê um nome e escolha a pasta).
6. Arraste pastas e canais para reordenar.
7. Pronto. Clique em qualquer avatar para abrir o canal em uma nova aba.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

💡 DICAS

• Quer levar sua lista para outro computador? Use o botão de exportar para baixar um JSON e o de importar para restaurar.
• Esqueceu o nome do canal? Os avatares ajudam a reconhecer rapidamente.
• Você pode recolher pastas para focar só em alguns temas no momento.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📬 FEEDBACK

Sugestões, bugs ou ideias? Abra uma issue no repositório:
https://github.com/felipeAguiarCode/chrome-youtube-fav

Feito com cuidado por @felipeAguiarCode.
