/**
 * ============================================================================
 * NEXO SHOP — Lógica da Aplicação (Catálogo, Filtros, Modal e Voltar ao Topo)
 * ============================================================================
 * Nota de segurança:
 * - Todos os textos de produtos são inseridos via textContent (sem innerHTML)
 *   para evitar XSS caso o catálogo seja editado manualmente.
 * - O gate +18 usa sessionStorage no navegador e NÃO substitui verificação
 *   legal de maioridade no servidor.
 */

(function () {
  "use strict";

  // --------------------------------------------------------------------------
  // 1. Verificação de passagem pelo Aviso +18 (client-side)
  // --------------------------------------------------------------------------
  try {
    var confirmado = sessionStorage.getItem("nexo_maior_18");
    if (confirmado !== "confirmado") {
      window.location.replace("index.html");
      return;
    }
  } catch (e) {
    // Caso sessionStorage esteja indisponível, mantém a página acessível sem quebrar
  }

  // --------------------------------------------------------------------------
  // 2. Referências de DOM e Configuração
  // --------------------------------------------------------------------------
  var config = window.NEXO_CONFIG || {};
  var produtos = Array.isArray(window.NEXO_PRODUTOS) ? window.NEXO_PRODUTOS : [];

  var gridEl = document.getElementById("product-grid");
  var countEl = document.getElementById("catalog-count");
  var filtersEl = document.getElementById("category-filters");
  var emptyStateEl = document.getElementById("empty-state");
  var resetFilterBtn = document.getElementById("reset-filter-btn");
  var configNoticeEl = document.getElementById("whatsapp-config-notice");
  var backToTopBtn = document.getElementById("back-to-top-btn");

  // Modal
  var modalEl = document.getElementById("product-modal");
  var modalCloseBtn = document.getElementById("modal-close-btn");
  var modalImgEl = document.getElementById("modal-img");
  var modalSoldoutBadgeEl = document.getElementById("modal-soldout-badge");
  var modalCategoryEl = document.getElementById("modal-category");
  var modalTitleEl = document.getElementById("modal-title");
  var modalPriceEl = document.getElementById("modal-price");
  var modalDescEl = document.getElementById("modal-description");
  var modalWhatsappBtn = document.getElementById("modal-whatsapp-btn");
  var modalSoldoutBtn = document.getElementById("modal-soldout-btn");

  var categoriaAtiva = "Todos";
  var whatsappNumeroLimpo = limparNumeroWhatsapp(config.whatsappNumero);

  if (configNoticeEl) {
    configNoticeEl.hidden = Boolean(whatsappNumeroLimpo);
  }

  // --------------------------------------------------------------------------
  // 3. Utilitários Seguros (Sanitização e Formatação)
  // --------------------------------------------------------------------------
  function limparNumeroWhatsapp(valor) {
    if (typeof valor !== "string") return "";
    var digitos = valor.replace(/\D/g, "");
    // Aceita números válidos entre 10 e 15 dígitos (ex.: 5511999999999)
    if (digitos.length < 10 || digitos.length > 15) return "";
    return digitos;
  }

  function sanitizarCaminhoImagem(src) {
    var fallback = config.imagemPadrao || "assets/img/placeholder-produto.svg";
    if (typeof src !== "string" || !src.trim()) return fallback;
    var limpo = src.trim();
    if (limpo.indexOf("assets/img/") === 0 || /^https:\/\//i.test(limpo)) {
      return limpo;
    }
    return fallback;
  }

  function formatarPreco(preco) {
    var numero = Number(preco);
    if (!Number.isFinite(numero) || numero <= 0) {
      return config.textoPrecoZero || "Sob consulta";
    }
    return numero.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });
  }

  function montarUrlWhatsapp(produto) {
    // Regra rígida: nunca gerar link de WhatsApp para produto esgotado
    if (!produto || produto.esgotado === true || !whatsappNumeroLimpo) {
      return null;
    }
    var precoTexto = formatarPreco(produto.preco);
    var mensagem =
      "Olá! Vim pelo catálogo NEXO SHOP (+18) e tenho interesse no item:\n" +
      "- Produto: " + String(produto.nome || "") + "\n" +
      "- Código: " + String(produto.id || "") + "\n" +
      "- Valor: " + precoTexto;

    return "https://wa.me/" + whatsappNumeroLimpo + "?text=" + encodeURIComponent(mensagem);
  }

  // --------------------------------------------------------------------------
  // 4. Renderização de Filtros e Catálogo
  // --------------------------------------------------------------------------
  function obterCategorias() {
    var mapa = Object.create(null);
    var lista = ["Todos"];
    produtos.forEach(function (item) {
      var cat = typeof item.categoria === "string" ? item.categoria.trim() : "";
      if (cat && !mapa[cat]) {
        mapa[cat] = true;
        lista.push(cat);
      }
    });
    return lista;
  }

  function renderizarFiltros() {
    if (!filtersEl) return;
    filtersEl.textContent = "";

    var categorias = obterCategorias();
    categorias.forEach(function (cat) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-pill" + (cat === categoriaAtiva ? " is-active" : "");
      btn.textContent = cat;
      btn.setAttribute("aria-pressed", cat === categoriaAtiva ? "true" : "false");

      btn.addEventListener("click", function () {
        categoriaAtiva = cat;
        renderizarFiltros();
        renderizarCatalogo();
      });

      filtersEl.appendChild(btn);
    });
  }

  function criarCardProduto(produto) {
    var esgotado = produto.esgotado === true;
    var urlWhatsapp = montarUrlWhatsapp(produto);

    var article = document.createElement("article");
    article.className = "product-card" + (esgotado ? " is-soldout" : "");
    article.setAttribute("data-product-id", String(produto.id || ""));

    // Área da imagem
    var mediaDiv = document.createElement("div");
    mediaDiv.className = "product-media";

    var mediaBtn = document.createElement("button");
    mediaBtn.type = "button";
    mediaBtn.className = "product-media-btn";
    mediaBtn.setAttribute("aria-label", "Ver resumo de " + String(produto.nome || "produto"));
    mediaBtn.addEventListener("click", function () {
      abrirModal(produto);
    });

    var img = document.createElement("img");
    img.className = "product-img";
    img.src = sanitizarCaminhoImagem(produto.imagem);
    img.alt = String(produto.nome || "Produto NEXO SHOP");
    img.loading = "lazy";
    img.addEventListener("error", function () {
      var fallback = config.imagemPadrao || "assets/img/placeholder-produto.svg";
      if (img.getAttribute("src") !== fallback) {
        img.src = fallback;
      }
    });

    mediaBtn.appendChild(img);
    mediaDiv.appendChild(mediaBtn);

    if (esgotado) {
      var badge = document.createElement("span");
      badge.className = "badge-soldout";
      badge.textContent = "Esgotado";
      mediaDiv.appendChild(badge);
    }

    // Corpo do card
    var bodyDiv = document.createElement("div");
    bodyDiv.className = "product-body";

    var catEl = document.createElement("p");
    catEl.className = "product-category";
    catEl.textContent = String(produto.categoria || "Geral");

    var nameEl = document.createElement("h3");
    nameEl.className = "product-name";
    nameEl.textContent = String(produto.nome || "Produto sem nome");

    var descEl = document.createElement("p");
    descEl.className = "product-desc";
    descEl.textContent = String(produto.descricao || "");

    var priceEl = document.createElement("p");
    priceEl.className = "product-price";
    priceEl.textContent = formatarPreco(produto.preco);

    // Ações do card
    var actionsDiv = document.createElement("div");
    actionsDiv.className = "product-actions";

    if (esgotado) {
      var soldoutBtn = document.createElement("button");
      soldoutBtn.type = "button";
      soldoutBtn.className = "btn btn-disabled btn-block";
      soldoutBtn.disabled = true;
      soldoutBtn.textContent = "Esgotado";
      actionsDiv.appendChild(soldoutBtn);
    } else if (urlWhatsapp) {
      var waLink = document.createElement("a");
      waLink.href = urlWhatsapp;
      waLink.className = "btn btn-primary btn-block";
      waLink.target = "_blank";
      waLink.rel = "noopener noreferrer";
      waLink.textContent = "Pedir no WhatsApp";
      actionsDiv.appendChild(waLink);
    } else {
      var pendingBtn = document.createElement("button");
      pendingBtn.type = "button";
      pendingBtn.className = "btn btn-disabled btn-block";
      pendingBtn.disabled = true;
      pendingBtn.textContent = "WhatsApp não configurado";
      actionsDiv.appendChild(pendingBtn);
    }

    var detailsBtn = document.createElement("button");
    detailsBtn.type = "button";
    detailsBtn.className = "btn btn-secondary btn-block";
    detailsBtn.textContent = "Ver resumo";
    detailsBtn.addEventListener("click", function () {
      abrirModal(produto);
    });
    actionsDiv.appendChild(detailsBtn);

    bodyDiv.appendChild(catEl);
    bodyDiv.appendChild(nameEl);
    bodyDiv.appendChild(descEl);
    bodyDiv.appendChild(priceEl);
    bodyDiv.appendChild(actionsDiv);

    article.appendChild(mediaDiv);
    article.appendChild(bodyDiv);

    return article;
  }

  function renderizarCatalogo() {
    if (!gridEl) return;

    var filtrados = produtos.filter(function (item) {
      if (categoriaAtiva === "Todos") return true;
      return String(item.categoria || "").trim() === categoriaAtiva;
    });

    gridEl.textContent = "";

    if (countEl) {
      var total = filtrados.length;
      countEl.textContent = total === 1 ? "1 item exibido" : total + " itens exibidos";
    }

    if (filtrados.length === 0) {
      if (emptyStateEl) emptyStateEl.hidden = false;
      return;
    }

    if (emptyStateEl) emptyStateEl.hidden = true;

    filtrados.forEach(function (produto) {
      gridEl.appendChild(criarCardProduto(produto));
    });
  }

  if (resetFilterBtn) {
    resetFilterBtn.addEventListener("click", function () {
      categoriaAtiva = "Todos";
      renderizarFiltros();
      renderizarCatalogo();
    });
  }

  // --------------------------------------------------------------------------
  // 5. Modal / Resumo Simples
  // --------------------------------------------------------------------------
  function abrirModal(produto) {
    if (!modalEl || !produto) return;

    var esgotado = produto.esgotado === true;
    var urlWhatsapp = montarUrlWhatsapp(produto);

    modalImgEl.src = sanitizarCaminhoImagem(produto.imagem);
    modalImgEl.alt = String(produto.nome || "Produto NEXO SHOP");
    modalSoldoutBadgeEl.hidden = !esgotado;
    modalCategoryEl.textContent = String(produto.categoria || "Geral");
    modalTitleEl.textContent = String(produto.nome || "");
    modalPriceEl.textContent = formatarPreco(produto.preco);
    modalDescEl.textContent = String(produto.descricao || "");

    if (esgotado) {
      modalWhatsappBtn.hidden = true;
      modalWhatsappBtn.setAttribute("href", "#");
      modalSoldoutBtn.hidden = false;
      modalSoldoutBtn.textContent = "Produto Esgotado";
    } else if (urlWhatsapp) {
      modalWhatsappBtn.hidden = false;
      modalWhatsappBtn.setAttribute("href", urlWhatsapp);
      modalSoldoutBtn.hidden = true;
    } else {
      modalWhatsappBtn.hidden = true;
      modalWhatsappBtn.setAttribute("href", "#");
      modalSoldoutBtn.hidden = false;
      modalSoldoutBtn.textContent = "WhatsApp não configurado";
    }

    modalEl.hidden = false;
    document.body.style.overflow = "hidden";
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function fecharModal() {
    if (!modalEl) return;
    modalEl.hidden = true;
    document.body.style.overflow = "";
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", fecharModal);
  }

  if (modalEl) {
    modalEl.addEventListener("click", function (event) {
      if (event.target === modalEl) {
        fecharModal();
      }
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && modalEl && !modalEl.hidden) {
      fecharModal();
    }
  });

  // --------------------------------------------------------------------------
  // 6. Botão Flutuante "Voltar ao Topo" (visível após 600px de rolagem)
  // --------------------------------------------------------------------------
  function atualizarBotaoTopo() {
    if (!backToTopBtn) return;
    var scrollY = window.scrollY || window.pageYOffset || 0;
    backToTopBtn.hidden = scrollY < 600;
  }

  if (backToTopBtn) {
    window.addEventListener("scroll", atualizarBotaoTopo, { passive: true });
    backToTopBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    atualizarBotaoTopo();
  }

  // Inicialização
  renderizarFiltros();
  renderizarCatalogo();
})();
