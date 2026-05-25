# Screenshots para a Chrome Web Store

A Web Store exige **pelo menos 1** screenshot (até 5). É a parte que mais converte na página da extensão — não pule.

## Requisitos técnicos (oficiais)

| Item | Valor |
| --- | --- |
| Dimensões | **1280×800** ou **640×400** (pixels) |
| Formato | JPEG **ou** PNG **24 bits sem canal alfa** |
| Quantidade | mínimo 1, máximo 5 |

### O problema do "PNG sem alfa"

O PNG padrão exportado pela maioria das ferramentas tem 32 bits (RGB + alfa). A Web Store **rejeita** isso. Você precisa salvar como **PNG 24 bits (RGB sem alfa)** ou **JPEG**.

Conversões fáceis:

- **Photoshop:** `Arquivo → Exportar → Salvar para a Web (legado)` → PNG-24, **desmarcar "Transparência"**.
- **GIMP:** `Imagem → Achatar imagem` antes de exportar.
- **Paint.NET:** já salva sem alfa por padrão em "Auto-Detect" se a imagem não tiver transparência.
- **PowerShell (sem instalar nada — converte para JPEG, o mais simples):**

  ```powershell
  Add-Type -AssemblyName System.Drawing
  $src = "C:\caminho\screenshot.png"
  $dst = "C:\caminho\screenshot.jpg"
  $img = [System.Drawing.Image]::FromFile($src)
  $img.Save($dst, [System.Drawing.Imaging.ImageFormat]::Jpeg)
  $img.Dispose()
  ```

- **Online:** ezgif, squoosh.app etc. funcionam, mas evite serviços que recomprimem demais.

---

## Como tirar os prints

O side panel do Chrome **não tem 1280×800** de largura por natureza — ele é estreito. Você tem duas estratégias:

### Estratégia 1 (recomendada) — Screenshot do desktop inteiro + composição

Print da tela toda mostrando o YouTube aberto **com o side panel ancorado à direita**. Aí dá pra cortar para 1280×800 ou redimensionar.

1. Abra o YouTube em uma aba.
2. Clique no ícone da extensão para abrir o side panel à direita.
3. Use o atalho do Windows `Win + Shift + S` (ferramenta de captura) e selecione a área da tela.
4. Cole no Paint, GIMP, Photoshop ou similar.
5. Redimensione / corte para exatamente **1280×800**.
6. Exporte como PNG-24 (sem alfa) ou JPEG.

A imagem já existente em [`../.github/preview/full_desktop.png`](../.github/preview/full_desktop.png) é exatamente esse tipo de composição. Verifique o tamanho dela:

```powershell
$img = [System.Drawing.Image]::FromFile("C:\www\side-projects\yt-fav\.github\preview\full_desktop.png")
"$($img.Width) x $($img.Height)"
$img.Dispose()
```

Se ela for grande, redimensione para 1280×800 e remova o alfa antes de subir.

### Estratégia 2 — Print só do side panel + mockup

Mais polido visualmente, mas dá mais trabalho:

1. Capture só o side panel (ele tem ~400px de largura).
2. Componha em um fundo neutro (cinza claro / cinza escuro) na arte 1280×800, com o side panel centralizado ou alinhado à direita.
3. Adicione um título curto sobreposto ("Suas pastas, no side panel do Chrome").
4. Exporte.

Ferramentas que ajudam: Figma, Canva, ShotSnapp, Screenshot.rocks, Mockup Photos.

---

## Roteiro sugerido — 5 screenshots

Use os 5 slots para contar uma história. Sugestão de ordem:

1. **Hero** — side panel ancorado à direita do YouTube, com várias pastas visíveis. (É o `full_desktop.png` que você já tem.)
2. **Carrosséis em destaque** — close em uma pasta com muitos canais, mostrando o scroll horizontal.
3. **Modo edição** — adicionando um canal novo (formulário aberto).
4. **Pastas customizadas** — várias pastas com nomes diferentes (Programação, Música, etc.), mostrando a flexibilidade.
5. **Tema escuro** — o mesmo layout em dark mode, mostrando o suporte.

Cada slot pode ter um título sobreposto curto (3–6 palavras). Não é obrigatório, mas converte muito mais.

---

## Checagem final antes de subir

- [ ] Cada arquivo tem **exatamente 1280×800** ou **640×400**.
- [ ] Cada arquivo é JPEG **ou** PNG **24 bits sem canal alfa**.
- [ ] Nenhum texto ilegível (use no mínimo 18–22px efetivos no print final).
- [ ] Nenhuma informação sensível visível (e-mails reais, abas com outro conteúdo, etc.).
- [ ] Avatares visíveis não infringem marcas registradas de forma agressiva (canais conhecidos são ok, mas evite logos como "atrativo principal" do print).

Se uploadar um arquivo fora do formato, a Web Store devolve um erro inline na hora — não chega a entrar em revisão. Então é seguro iterar.
