# Justificativas das permissões (aba Privacidade)

A Chrome Web Store exige uma justificativa textual para **cada** permissão e **cada** `host_permission` declarada no `manifest.json`. Cole as respostas abaixo, uma por campo.

> Dica: as respostas estão curtas de propósito. A revisão automática gosta de justificativas objetivas que ligam diretamente a permissão a uma funcionalidade visível para o usuário.

---

## Finalidade única ("Single purpose")

Campo obrigatório no topo da aba Privacidade.

```
Organizar canais favoritos do YouTube em pastas temáticas e exibi-los em uma interface de carrosséis horizontais dentro do side panel do Chrome, permitindo acesso rápido aos canais sem depender da página de Inscrições do YouTube.
```

---

## Permissão: `sidePanel`

```
A extensão é inteiramente renderizada no side panel nativo do Chrome. Esta permissão é necessária para registrar e abrir o painel lateral que contém a lista de pastas e canais do usuário.
```

---

## Permissão: `storage`

```
Usada para persistir localmente as pastas e canais criados pelo usuário, as preferências de tema e o cache de avatares dos canais (TTL de 7 dias). Todos os dados ficam em chrome.storage.local, no navegador do próprio usuário — nada é enviado a servidores externos.
```

---

## Permissão: `tabs`

```
Quando o usuário clica em um card de canal no side panel, a extensão abre o canal correspondente em uma nova aba do navegador. A permissão "tabs" é necessária para essa ação.
```

---

## Host permission: `https://www.youtube.com/*`

```
A extensão faz uma requisição à página pública de cada canal do YouTube para extrair a URL do avatar a partir da meta tag og:image. Essa imagem é exibida no card do canal dentro da extensão e mantida em cache local por 7 dias para reduzir requisições. Nenhuma outra informação é lida ou enviada.
```

---

## Uso de "código remoto" *("remote code")*

Selecione:

```
Não estou usando código remoto.
```

A extensão não carrega scripts externos, não usa eval, não baixa código em runtime — só lê o HTML público de uma página para extrair uma meta tag.

---

## Coleta de dados do usuário

Quando a Web Store pergunta "Quais tipos de dados de usuários sua extensão coleta?", marque **nenhuma das opções**. A extensão não coleta absolutamente nada.

Se houver um campo de texto livre para explicar:

```
A extensão não coleta, transmite, vende ou compartilha dados de usuários. Todo o estado (pastas, canais, preferências, cache de avatares) é armazenado exclusivamente em chrome.storage.local, dentro do navegador do usuário. A única requisição de rede que a extensão faz é à página pública do canal no YouTube para extrair a URL do avatar (meta tag og:image).
```

---

## Certificações finais

Marque as três caixas no fim da aba Privacidade:

- ✅ Não estou vendendo nem transferindo dados de usuários para terceiros não autorizados.
- ✅ Não estou usando nem transferindo dados de usuários para fins não relacionados ao único propósito do meu item.
- ✅ Não estou usando nem transferindo dados de usuários para determinar a capacidade de pagamento ou para conceder crédito.
