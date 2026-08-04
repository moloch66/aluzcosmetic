export const PRODUCTS = [
  {
    id: "balmo-mandarina",
    name: "Balmo Facial Iluminador de Mandarina & Rosa Mosqueta",
    category: "Hidratação & Brilho",
    price: 144.00,
    rating: 4.9,
    reviewsCount: 128,
    image: "https://images.unsplash.com/photo-1608248597263-00079e9603f9?q=80&w=800&auto=format&fit=crop",
    secondaryImage: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=800&auto=format&fit=crop",
    tag: "Mais Vendido",
    volume: "50g",
    description: "Formulado para transformar a pele através do poder nutritivo da Mandarina Silvestre e do Extrato Concentrado de Rosa Mosqueta. Proporciona elasticidade instantânea, toque aveludado e uma luminosidade radiante com acabamento acetinado.",
    ingredients: ["Óleo Concentrado de Rosa Mosqueta", "Extrato Natural de Mandarina", "Manteiga de Karité Pura", "Vitamina C Estabilizada"],
    benefits: [
      "Regeneração profunda da barreira cutânea",
      "Brilho dourado natural sem resíduo oleoso",
      "Combate os sinais do estresse oxidativo solar"
    ]
  },
  {
    id: "serum-restaurador",
    name: "Sérum Facial Restaurador de Rosa Mosqueta & Açaí",
    category: "Tratamento Noturno & Rejuvenescimento",
    price: 134.00,
    rating: 5.0,
    reviewsCount: 242,
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop",
    secondaryImage: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?q=80&w=800&auto=format&fit=crop",
    tag: "Favorito da Comunidade",
    volume: "30ml",
    description: "Gotas de luz e elixir botânico que aceleram a renovação celular noturna. A combinação sinérgica entre antioxidantes do Açaí da Amazônia e bioativos da Rosa Mosqueta uniformiza a textura da pele enquanto você dorme.",
    ingredients: ["Extrato de Açaí Biológico", "Rosa Mosqueta Prensada a Frio", "Ácido Hialurônico Multiativo", "Escalano Vegetal"],
    benefits: [
      "Redução visível de linhas de expressão",
      "Firmeza e efeito lifting botânico imediato",
      "Nutrição profunda com toque seco"
    ]
  },
  {
    id: "conjunto-power-night",
    name: "Conjunto de Cuidados com a Pele Power Advanced Night Repair",
    category: "Kit Completo de Tratamento",
    price: 380.00,
    rating: 5.0,
    reviewsCount: 96,
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=800&auto=format&fit=crop",
    secondaryImage: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=800&auto=format&fit=crop",
    tag: "Edição Especial + Gua Sha Grátis",
    volume: "Kit 3 Produtos",
    description: "O ritual definitivo de renovação celular. Inclui o Balmo Iluminador, o Sérum Restaurador e a Pedra Gua Sha de Quartzo Rosa para drenagem linfática e contorno facial esculpido.",
    ingredients: ["Fórmulas Botânicas 100% Naturais", "Extratos Orgânicos Certificados", "Ativos Bio-Idênticos"],
    benefits: [
      "Ritual completo de Reparo, Firmeza e Hidratação",
      "Incentiva a circulação e renovação dérmica",
      "Experiência sensorial e relaxamento profundo"
    ]
  },
  {
    id: "nectar-elixir-solar",
    name: "Elixir Solar Néctar Dourado FPS 50+",
    category: "Proteção Solar & Glow",
    price: 198.00,
    rating: 4.9,
    reviewsCount: 84,
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=800&auto=format&fit=crop",
    secondaryImage: "https://images.unsplash.com/photo-1512290900673-066e2c39e248?q=80&w=800&auto=format&fit=crop",
    tag: "Novo Lançamento",
    volume: "40ml",
    description: "Protetor solar facial de toque seco infusado com micropartículas refletoras de luz e filtros minerais avançados. Protege contra raios UVA/UVB e luz azul enquanto confere um viço radiante incomparável.",
    ingredients: ["Filtros Minerais de Zinco Não-Nano", "Micropartículas de Mica Mineral Dourada", "Extrato de Centella Asiática"],
    benefits: [
      "Proteção FPS 50+ de amplo espectro",
      "Efeito blur e luminosidade solar imediata",
      "Resistente à água e ao suor"
    ]
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Isabella R.",
    date: "28 Jul",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
    text: "Simplesmente apaixonada pela linha ALUZ! O Sérum Restaurador é a coisa mais espetacular que já usei na minha pele. No dia seguinte você acorda com uma luminosidade natural e sedosa. Não troco por nada!",
    verified: true,
    boughtProduct: "Sérum Facial Restaurador"
  },
  {
    id: 2,
    name: "Mariana S.",
    date: "25 Jul",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&auto=format&fit=crop",
    text: "O balmo da ALUZ tem um aroma divinal de mandarina e deixa a pele com um viço impecável sem ficar melado. Minha maquiagem fica incrível sobre ele! Vale cada centavo investido.",
    verified: true,
    boughtProduct: "Balmo Facial Iluminador"
  },
  {
    id: 3,
    name: "Luciana M.",
    date: "19 Jul",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop",
    text: "Sou extremamente alérgica a cosméticos com parabenos e fragrâncias sintéticas. A ALUZ mudou o cuidado com minha pele! Pele hidratada, firme e protegida sem irritações.",
    verified: true,
    boughtProduct: "Conjunto Power Night Repair"
  },
  {
    id: 4,
    name: "Joana C.",
    date: "15 Jul",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=200&auto=format&fit=crop",
    text: "Comprei o kit completo de presente e acabei ficando para mim de tão perfeito. A embalagem de luxo, o toque dos óleos na pele e o aroma natural transformam o ritual noturno em um spa.",
    verified: true,
    boughtProduct: "Kit Completo de Cuidados"
  }
];

export const RITUALLS = [
  {
    id: "morning",
    title: "Ritual Sol Nascente",
    subtitle: "Despertar & Brilho Natural",
    time: "Manhã",
    bgColor: "from-amber-500/10 via-yellow-200/20 to-orange-400/10",
    glowColor: "rgba(245, 158, 11, 0.25)",
    description: "Desperte os sentidos da sua pele com hidratação leve e barreira antioxidante contra o sol e a poluição urbana.",
    steps: [
      "1. Limpeza suave com água mineral morna",
      "2. 3 gotas do Sérum Restaurador de Rosa Mosqueta",
      "3. Aplicação do Elixir Solar Néctar Dourado FPS 50"
    ]
  },
  {
    id: "midday",
    title: "Ritual Sol Pleno",
    subtitle: "Revigoramento & Proteção Activa",
    time: "Tarde",
    bgColor: "from-amber-300/20 via-amber-100/30 to-yellow-500/10",
    glowColor: "rgba(234, 179, 8, 0.3)",
    description: "Renove o viço do meio do dia e reponha o equilíbrio hídrico com toque aveludado instantâneo.",
    steps: [
      "1. Borrifada refrescante de água termal",
      "2. Pequena quantidade do Balmo Iluminador de Mandarina nas macas do rosto",
      "3. Reaplicação suave de proteção solar"
    ]
  },
  {
    id: "evening",
    title: "Ritual Ocaso & Luz Noturna",
    subtitle: "Reparo Profundo & Renovação Botânica",
    time: "Noite",
    bgColor: "from-amber-900/10 via-stone-800/10 to-amber-600/15",
    glowColor: "rgba(180, 83, 9, 0.3)",
    description: "Nutrição e regeneração intensiva enquanto o corpo descansa, restaurando a luminosidade da juventude.",
    steps: [
      "1. Massagem facial relaxante com a pedra Gua Sha de Quartzo",
      "2. Aplicação generosa do Balmo Facial Iluminador",
      "3. Selagem nutritiva com 4 gotas do Sérum Restaurador"
    ]
  }
];
