# NEXO SHOP

Site estático minimalista em **HTML5, CSS3 e JavaScript puro** para o catálogo **NEXO SHOP** (*Direto ao ponto.*), preparado para versionamento no **GitHub** e gestão manual sem banco de dados.

## Estrutura do Projeto

```text
nexo/
├── index.html                   # Página de entrada / Aviso +18 (link dos Stories)
├── loja.html                    # Catálogo NEXO SHOP
├── README.md                    # Guia de edição e publicação
└── assets/
    ├── css/
    │   └── styles.css           # Estilos minimalistas P&B (mobile-first)
    ├── js/
    │   ├── produtos.js          # Fonte única de produtos e configuração do WhatsApp
    │   └── app.js               # Renderização segura, filtros, modal e voltar ao topo
    └── img/
        ├── logo-nexo.svg        # Slot da logo (substituível pela logo oficial)
        └── placeholder-produto.svg  # Imagem padrão para itens sem foto
```

> **Nota sobre o aviso +18 (`index.html`):** a verificação de maioridade é executada no navegador (*client-side* via `sessionStorage`). Ela funciona como barreira informativa de entrada, mas **não substitui verificação legal de idade no servidor** (*server-side*).

---

## Como Gerenciar Manualmente

### 1. Configurar o número de WhatsApp
Abra `assets/js/produtos.js` e preencha `whatsappNumero` apenas com números (DDI + DDD + número):

```js
window.NEXO_CONFIG = {
  whatsappNumero: "5511999999999", // Exemplo: 55 + DDD + número
  textoPrecoZero: "Sob consulta",
  imagemPadrao: "assets/img/placeholder-produto.svg"
};
```

### 2. Adicionar ou remover um produto
Em `assets/js/produtos.js`, edite a lista `window.NEXO_PRODUTOS`. Cada produto deve manter estes campos:

```js
{
  id: "nexo-007",
  nome: "Nome do Produto",
  categoria: "Categoria",
  preco: 0, // Use número (ex.: 89.90) ou 0 para exibir "Sob consulta"
  imagem: "assets/img/placeholder-produto.svg",
  esgotado: false,
  descricao: "Descrição curta do item."
}
```

- **Para adicionar:** copie um bloco `{ ... }`, cole no final da lista separado por vírgula e atualize `id` e dados.
- **Para remover:** apague o bloco `{ ... }` correspondente.
- **Importante:** nunca adicione nem exiba quantidade numérica de estoque.

### 3. Alternar estado de esgotado (`esgotado`)
No item desejado em `assets/js/produtos.js`:
- `esgotado: true` — exibe o selo **"Esgotado"**, desabilita a compra e bloqueia o envio pelo WhatsApp.
- `esgotado: false` — libera o botão **"Pedir no WhatsApp"**.

### 4. Trocar imagens e logo
1. Coloque as fotos dos produtos dentro de `assets/img/` (ex.: `assets/img/produto-01.jpg`).
2. Atualize o campo `imagem` do produto em `assets/js/produtos.js` para `"assets/img/produto-01.jpg"`.
3. Para trocar a logo do topo, substitua `assets/img/logo-nexo.svg` pela sua arte ou altere o caminho da tag `<img class="brand-logo-img">` em `loja.html`.

### 5. Publicar atualizações via GitHub
Pelo navegador (GitHub Web) ou via terminal Git:

```bash
git add .
git commit -m "Atualiza catálogo NEXO"
git push origin main
```

Se a hospedagem (GitHub Pages, Cloudflare Pages ou Vercel) estiver conectada ao repositório, o site será atualizado automaticamente após o `push`.
