export type Place = {
  id: string;
  name: string;
  type: "Atração" | "Restaurante" | "Bar" | "Engenharia";
  region: string;
  price: number;
  priceLabel: string;
  rating: string;
  risk: number;
  duration: string;
  emoji: string;
  tags: string[];
  description: string;
  whyVisit: string;
  ticketUrl?: string;
  menuUrl?: string;
  nearby: string[];
};

export const places: Place[] = [
  {
    id: "cristo-redentor",
    name: "Cristo Redentor",
    type: "Atração",
    region: "Cosme Velho",
    price: 100,
    priceLabel: "R$ 80 - 120",
    rating: "4,8",
    risk: 1,
    duration: "3h",
    emoji: "⛰️",
    tags: ["Vista", "Clássico", "Turismo"],
    description:
      "Um dos principais cartões-postais do Brasil, com vista panorâmica do Rio de Janeiro.",
    whyVisit:
      "É uma experiência clássica para quem visita o Rio pela primeira vez e rende uma das melhores vistas da cidade.",
    ticketUrl: "https://www.tremdocorcovado.rio/",
    nearby: ["Parque Lage", "Lagoa Rodrigo de Freitas", "Jardim Botânico"],
  },
  {
    id: "pao-de-acucar",
    name: "Pão de Açúcar",
    type: "Atração",
    region: "Urca",
    price: 140,
    priceLabel: "R$ 120 - 150",
    rating: "4,7",
    risk: 1,
    duration: "3h",
    emoji: "🚡",
    tags: ["Vista", "Natureza", "Clássico"],
    description:
      "Passeio de bondinho com vista para a Baía de Guanabara, Urca, Botafogo e praias da Zona Sul.",
    whyVisit:
      "Combina natureza, vista panorâmica e uma experiência muito marcante para turistas.",
    ticketUrl: "https://bondinho.com.br/",
    nearby: ["Praia Vermelha", "Bar Urca", "Mureta da Urca"],
  },
  {
    id: "museu-do-amanha",
    name: "Museu do Amanhã",
    type: "Engenharia",
    region: "Porto Maravilha",
    price: 30,
    priceLabel: "R$ 30",
    rating: "4,6",
    risk: 2,
    duration: "2h",
    emoji: "🏛️",
    tags: ["Arquitetura", "Engenharia", "Cultura"],
    description:
      "Museu moderno projetado por Santiago Calatrava, localizado na região revitalizada do Porto Maravilha.",
    whyVisit:
      "É muito interessante para engenharia civil por envolver arquitetura, estrutura, urbanismo e revitalização urbana.",
    ticketUrl: "https://museudoamanha.org.br/",
    nearby: ["Boulevard Olímpico", "Mural Etnias", "AquaRio"],
  },
  {
    id: "maracana",
    name: "Maracanã",
    type: "Engenharia",
    region: "Maracanã",
    price: 70,
    priceLabel: "R$ 40 - 90",
    rating: "4,5",
    risk: 2,
    duration: "1h30",
    emoji: "⚽",
    tags: ["Futebol", "Engenharia", "História"],
    description:
      "Um dos estádios mais famosos do mundo, com possibilidade de tour guiado e visita às áreas internas.",
    whyVisit:
      "Além do valor esportivo, é interessante pela estrutura, reformas e importância urbana do estádio.",
    ticketUrl: "https://www.tourmaracana.com.br/",
    nearby: ["Quinta da Boa Vista", "São Cristóvão", "Tijuca"],
  },
  {
    id: "bar-urca",
    name: "Bar Urca",
    type: "Bar",
    region: "Urca",
    price: 80,
    priceLabel: "R$ 50 - 120",
    rating: "4,7",
    risk: 1,
    duration: "1h30",
    emoji: "🍻",
    tags: ["Bar", "Vista", "Noite"],
    description:
      "Bar tradicional da Urca, famoso pelos petiscos e pela experiência de sentar na mureta.",
    whyVisit:
      "É uma opção muito boa para fim de tarde ou noite leve, com vista e clima carioca.",
    menuUrl: "https://barurca.com.br/",
    nearby: ["Mureta da Urca", "Praia Vermelha", "Pão de Açúcar"],
  },
  {
    id: "confeitaria-colombo",
    name: "Confeitaria Colombo",
    type: "Restaurante",
    region: "Centro",
    price: 70,
    priceLabel: "R$ 40 - 100",
    rating: "4,6",
    risk: 2,
    duration: "1h",
    emoji: "🍰",
    tags: ["Histórico", "Almoço", "Cultura"],
    description:
      "Confeitaria histórica no Centro do Rio, conhecida pela arquitetura, decoração e tradição.",
    whyVisit:
      "É uma boa parada para conhecer um lugar clássico do Rio sem fugir muito da região central.",
    menuUrl: "https://www.confeitariacolombo.com.br/",
    nearby: ["Theatro Municipal", "Real Gabinete Português", "Lapa"],
  },
];