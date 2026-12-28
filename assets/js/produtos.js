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
  // Número oficial de WhatsApp da NEXO (DDI + DDD + número)
  whatsappNumero: "5588996929255",

  // Texto exibido quando o preço ainda estiver zerado (preco: 0)
  textoPrecoZero: "Sob consulta",

  // Imagem padrão usada quando o produto não tiver foto própria
  imagemPadrao: "assets/img/placeholder-produto.svg"
};

window.NEXO_PRODUTOS = [
  {
    id: "nexo-001",
    nome: "Fone de ouvido com fio com caixa QKZ ak6 Jack 3.5mm fones de ouvido esportivos(Amarelo)",
    categoria: "Acessórios",
    preco: 33.90,
    imagem: "assets/img/qkzak6_com_fio_amarelo.webp",
    esgotado: false,
    descricao: "Fone de Ouvido Intra-Auricular QKZ AK6 - Conforto e Estilo  Experimente o som claro e sem ruídos com o Fone de Ouvido Intra-Auricular QKZ AK6. Ideal para quem busca qualidade e conforto durante o uso prolongado. "
  },
  {
    id: "nexo-002",
    nome: "Fone de ouvido com fio com caixa QKZ ak6 Jack 3.5mm fones de ouvido esportivos(Roxo)",
    categoria: "Acessórios",
    preco: 33.90,
    imagem: "assets/img/qkzak6_com_fio_roxo.webp",
    esgotado: true,
    descricao: "Fone de Ouvido Intra-Auricular QKZ AK6 - Conforto e Estilo  Experimente o som claro e sem ruídos com o Fone de Ouvido Intra-Auricular QKZ AK6. Ideal para quem busca qualidade e conforto durante o uso prolongado. "
  },
  {
    id: "nexo-003",
    nome: "Gel Lubrificante Íntimo K-Med Cimed(Ice)",
    categoria: "Íntimos +18",
    preco: 32.90,
    imagem: "assets/img/lubrificante_cimed_ice_200g.webp",
    esgotado: true,
    descricao: "K-MED ICE – EFEITO REFRESCANTE Proporciona uma sensação geladinha durante o uso, criando um contraste com o calor corporal e estimulando diferentes sensações."
  },
  {
    id: "nexo-004",
    nome: "Gel Lubrificante Íntimo K-Med Cimed(Hot)",
    categoria: "Íntimos +18",
    preco: 32.90,
    imagem: "assets/img/lubrificante_cimed_hot_200g.webp",
    esgotado: false,
    descricao: "K-MED HOT – EFEITO AQUECIMENTO Lubrificante com efeito de aquecimento suave, desenvolvido para proporcionar uma experiência com sensação de calor durante o uso."
  },
  {
    id: "nexo-005",
    nome: "Gel Lubrificante Íntimo K-Med Cimed(2 em 1)",
    categoria: "Íntimos +18",
    preco: 32.90,
    imagem: "assets/img/lubrificante_cimed_2em1_200g.webp",
    esgotado: false,
    descricao: "K-MED 2 EM 1 – LUBRIFICANTE E GEL DE MASSAGEM Combina lubrificação íntima com a possibilidade de uso como gel de massagem corporal. Contém vitamina E e é 100% à base de água."
  },
  {
    id: "nexo-006",
    nome: " Gel Lubrificante Íntimo Base De água Lubrigel 250g",
    categoria: "Íntimos +18",
    preco: 29.90,
    imagem: "assets/img/lubrificante_lubrigel_250g.webp",
    esgotado: false,
    descricao: "O Lubrigel é um lubrificante íntimo neutro à base de água em bisnaga, perfeito para ambos os sexos. Desenvolvido para proporcionar uma experiência suave e confortável durante as relações íntimas, este lubrificante é seguro, eficaz e discreto."
  },
  {
    id: "nexo-007",
    nome: "Preservativo Sexfree Sabor Chocolate",
    categoria: "Íntimos +18",
    preco: 3.00,
    imagem: "assets/img/preservativo_sexfree_chocolate.webp",
    esgotado: false,
    descricao: "Preservativo lubrificado com aroma e sabor de chocolate. Ideal para quem busca proteção confiável com uma fragrância envolvente."
  },
  {
    id: "nexo-008",
    nome: "Preservativo Sexfree Sabor Morango",
    categoria: "Íntimos +18",
    preco: 3.00,
    imagem: "assets/img/preservativo_sexfree_morango.webp",
    esgotado: false,
    descricao: "Preservativo lubrificado com aroma e sabor de morango. Combina segurança, conforto e um toque adocicado para sair da rotina."
  },
  {
    id: "nexo-009",
    nome: "Preservativo Sexfree Sabor Uva",
    categoria: "Íntimos +18",
    preco: 3.00,
    imagem: "assets/img/preservativo_sexfree_uva.webp",
    esgotado: false,
    descricao: "Preservativo lubrificado com aroma e sabor de uva. Oferece proteção segura e uma experiência mais leve, confortável e diferenciada."
  },
  {
    id: "nexo-010",
    nome: "Sabonete em Barra Natura Tododia Alecrim e Sálvia (5 un. de 90g)",
    categoria: "Cuidados",
    preco: 30.00,
    imagem: "assets/img/sabonete_embarra_tododia_alecrim+salvia.webp",
    esgotado: false,
    descricao: "Caixa com 5 sabonetes 100% vegetais de fragrância herbal refrescante. Limpa delicadamente sem ressecar e deixa a pele macia com sensação de frescor no banho."
  },
  {
    id: "nexo-011",
    nome: "Sabonete em Barra Natura Tododia Amora Vermelha e Jabuticaba (5 un. de 90g)",
    categoria: "Cuidados",
    preco: 30.00,
    imagem: "assets/img/sabonete_embarra_tododia_amoravermelha+jabuticaba.webp",
    esgotado: false,
    descricao: "Caixa com 5 sabonetes 100% vegetais de fragrância frutal vibrante. Faz espuma cremosa, limpa suavemente e mantém a pele macia, sedosa e perfumada."
  },
  {
    id: "nexo-012",
    nome: "Sabonete em Barra Natura Tododia Cereja Negra e Praliné (5 un. de 90g)",
    categoria: "Cuidados",
    preco: 30.00,
    imagem: "assets/img/sabonete_embarra_tododia_cerejanegra+praline.webp",
    esgotado: false,
    descricao: "Caixa com 5 sabonetes 100% vegetais com fragrância adocicada intensa. Limpa de forma gentil sem ressecar, deixando a pele hidratada e com toque suave após o banho."
  }
];
