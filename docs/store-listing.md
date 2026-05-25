# Página "Detalhes do app" — campos prontos

Este é o documento mestre. Cada campo abaixo corresponde a um campo do formulário da Chrome Web Store.

---

## 1. Detalhes do produto

### Título do pacote
> *(já vem preenchido do `manifest.json`)*

```
YouTube Favs
```

### Resumo do pacote
> Máx. 132 caracteres. Texto curto que aparece nos cards de busca da Web Store.

```
Organize seus canais favoritos do YouTube em pastas, com carrosséis estilo Netflix — direto no side panel do Chrome.
```

(126 caracteres — dentro do limite.)

Veja [`resumo.md`](resumo.md) para variações.

### Descrição
> Máx. 16.000 caracteres. Aparece na página da extensão.

Cole o conteúdo de [`descricao.md`](descricao.md) **na íntegra**.

### Categoria
**Recomendado:** `Produtividade`

Justificativa em [`categoria-e-idioma.md`](categoria-e-idioma.md).

### Idioma
**Recomendado:** `Português (Brasil)` — a UI e todos os textos da extensão estão em pt-BR.

---

## 2. Recursos gráficos

### Ícone da Store (obrigatório)
- **Tamanho:** 128×128 px
- **Arquivo:** [`../icons/icon128.png`](../icons/icon128.png) — já existe no projeto, basta arrastar.

### Vídeo promocional global *(opcional)*
Deixe em branco por enquanto. Pode ser adicionado depois.

### Prints (obrigatório — mínimo 1, máximo 5)
- **Tamanho:** 1280×800 px **ou** 640×400 px
- **Formato:** JPEG **ou** PNG de **24 bits sem canal alfa**
- **Importante:** PNGs comuns têm canal alfa (32 bits / RGBA). Salve em 24 bits (RGB) ou a Web Store rejeita.

Guia passo-a-passo: [`screenshots.md`](screenshots.md).

### Imagem em destaque *(opcional, mas recomendado)*
- **Tamanho:** 1400×560 px
- **Formato:** JPEG ou PNG 24 bits sem alfa
- Aparece se a Google escolher destacar a extensão. Não é obrigatório.

### Bloco de imagem pequena *(opcional)*
- **Tamanho:** 440×280 px

---

## 3. Aba "Privacidade" (próxima etapa após Detalhes do app)

### Finalidade única ("Single purpose")
Cole exatamente:

```
Organizar canais favoritos do YouTube em pastas e exibi-los em uma interface
de carrosséis horizontais dentro do side panel do Chrome, permitindo acesso
rápido aos canais sem depender da página de Inscrições do YouTube.
```

### Justificativas das permissões
Cole as respostas correspondentes do arquivo [`permissoes.md`](permissoes.md).

### Política de privacidade
- **Texto pronto:** [`politica-de-privacidade.md`](politica-de-privacidade.md)
- **Hospedagem:** você precisa publicar essa página em uma URL pública. Opções:
  - GitHub Pages a partir deste repositório (`Settings → Pages → Source: main / docs`)
  - Gist público
  - Qualquer página estática sua
- Cole a URL pública no campo "Política de privacidade".

### Declarações sobre uso de dados
Marque:
- ❌ Não coleta nem usa **informações de identificação pessoal**.
- ❌ Não coleta nem usa **informações de saúde**.
- ❌ Não coleta nem usa **informações financeiras ou de pagamento**.
- ❌ Não coleta nem usa **autenticação de usuários**.
- ❌ Não coleta nem usa **comunicações pessoais**.
- ❌ Não coleta nem usa **localização**.
- ❌ Não coleta nem usa **atividade dos usuários** (em sites de terceiros).
- ❌ Não coleta nem usa **conteúdo do site web** *(exceto o `og:image` do canal — isso é uso técnico, não coleta; veja a justificativa)*.

E confirme as três certificações no final:
- ✅ Não estou vendendo nem transferindo dados de usuários para terceiros não autorizados.
- ✅ Não estou usando nem transferindo dados de usuários para fins não relacionados ao único propósito do meu item.
- ✅ Não estou usando nem transferindo dados de usuários para determinar a capacidade de pagamento ou para conceder crédito.
