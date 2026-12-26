/**
 * ============================================================================
 * NEXO SHOP — Fonte Única de Configuração e Produtos
 * ============================================================================
 * Edite este arquivo diretamente no GitHub para:
 * 1. Configurar o número de WhatsApp oficial da loja
 * 2. Adicionar, editar ou remover produtos
 * 3. Alternar o estado de esgotado (true / false)
 *
 * IMPORTANTE: Nunca inclua quantidades numéricas de estoque aqui nem na UI.
 */

window.NEXO_CONFIG = {
  // Preencha apenas com números (DDI + DDD + número). Exemplo: "5511999999999"
  // Deixe vazio ("") enquanto não definir o número oficial.
  whatsappNumero: "",

  // Texto exibido quando o preço ainda estiver zerado (preco: 0)
  textoPrecoZero: "Sob consulta",

  // Imagem padrão usada quando o produto não tiver foto própria
  imagemPadrao: "assets/img/placeholder-produto.svg"
};

window.NEXO_PRODUTOS = [
  {
    id: "nexo-001",
    nome: "Kit Essencial Discreto",
    categoria: "Íntimos +18",
    preco: 0,
    imagem: "assets/img/placeholder-produto.svg",
    esgotado: false,
    descricao: "Conjunto minimalista para cuidado e bem-estar íntimo com acabamento fosco e embalagem discreta."
  },
  {
    id: "nexo-002",
    nome: "Gel Deslizante Neutro 100ml",
    categoria: "Íntimos +18",
    preco: 0,
    imagem: "assets/img/placeholder-produto.svg",
    esgotado: false,
    descricao: "Fórmula à base de água, sem fragrância e fácil de remover. Uso adulto."
  },
  {
    id: "nexo-003",
    nome: "Massageador Compacto Recarregável",
    categoria: "Íntimos +18",
    preco: 0,
    imagem: "assets/img/placeholder-produto.svg",
    esgotado: true,
    descricao: "Design ergonômico silencioso com carregamento USB e múltiplos modos de intensidade."
  },
  {
    id: "nexo-004",
    nome: "Vela Aromática de Massagem",
    categoria: "Sensorial",
    preco: 0,
    imagem: "assets/img/placeholder-produto.svg",
    esgotado: false,
    descricao: "Cera hidratante morna com toque suave na pele e aroma amadeirado leve."
  },
  {
    id: "nexo-005",
    nome: "Necessaire Minimalista Preta",
    categoria: "Acessórios",
    preco: 0,
    imagem: "assets/img/placeholder-produto.svg",
    esgotado: false,
    descricao: "Organizador compacto resistente à água para guardar itens pessoais com discrição."
  },
  {
    id: "nexo-006",
    nome: "Óleo Corporal Relaxante",
    categoria: "Sensorial",
    preco: 0,
    imagem: "assets/img/placeholder-produto.svg",
    esgotado: true,
    descricao: "Textura leve de rápida absorção para massagens e momentos de relaxamento."
  }
];
