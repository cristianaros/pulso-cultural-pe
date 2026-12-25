export interface GoodItem {
  type: "post" | "tote" | "pin" | "key" | "stick" | "bag";
  color: string;
  files: string[];
  jaName: string;
  esName: string;
  jaDesc: string;
  esDesc: string;
}

export interface CultureScene {
  image: string;
  alt: string;
  jaTitle: string;
  esTitle: string;
  jaText: string;
  esText: string;
}

export interface CultureDetail {
  jaTitle: string;
  esTitle: string;
  jaText: string;
  esText: string;
}

export interface TicketItem {
  num: string;
  image: string;
  jaName: string;
  esName: string;
}

export const navLinks = [
  { href: "#about", ja: "PULSOとは", es: "PULSO" },
  { href: "#culture", ja: "文化", es: "Cultura" },
  { href: "#retablo", ja: "レタブロ", es: "Retablo" },
  { href: "#goods", ja: "グッズ", es: "Colección" },
  { href: "#special", ja: "記念券", es: "Tickets" },
  { href: "#visit", ja: "開催情報", es: "Visita" },
] as const;

export const cultureScenes: CultureScene[] = [
  {
    image: "/assets/culture-marinera.png",
    alt: "Marinera",
    jaTitle: "マリネラ",
    esTitle: "Marinera",
    jaText:
      "白いハンカチを手に、二人が近づいたり離れたり。視線と足どりで気持ちを伝える踊りです。",
    esText:
      "Con pañuelos blancos, dos bailarines se acercan y se alejan. Sus miradas y sus pasos cuentan una historia de cortejo.",
  },
  {
    image: "/assets/culture-llama.png",
    alt: "Llama",
    jaTitle: "リャマ",
    esTitle: "Llama",
    jaText:
      "アンデスの高地で、古くから人々と暮らし、山道で荷物を運んできた動物です。",
    esText:
      "Compañera de las comunidades andinas, la llama ha transportado cargas por los caminos de montaña durante generaciones.",
  },
  {
    image: "/assets/culture-retablo.png",
    alt: "Retablo",
    jaTitle: "レタブロ",
    esTitle: "Retablo",
    jaText:
      "扉の向こうに広がる、小さな人形たちの世界。私がこの展覧会の中心に選んだ工芸品です。",
    esText:
      "Tras las puertas de una caja se abre un mundo en miniatura. Elegí esta artesanía como pieza central de la exposición.",
  },
];

export const cultureDetails: CultureDetail[] = [
  {
    jaTitle: "マチュピチュ",
    esTitle: "Machu Picchu",
    jaText:
      "アンデスの山々に囲まれたインカの遺跡。斜面に沿って石造りの建物や段々畑が連なります。",
    esText:
      "En esta ciudad inca, las construcciones de piedra y los andenes siguen las pendientes de la montaña.",
  },
  {
    jaTitle: "プカラの牛",
    esTitle: "Torito de Pucará",
    jaText:
      "家族の幸せや家の守りを願い、屋根に飾られる陶器の牛です。",
    esText:
      "Estas figuras de cerámica se colocan en los tejados como símbolo de protección y prosperidad.",
  },
  {
    jaTitle: "チューヨ",
    esTitle: "Chullo",
    jaText:
      "耳まで覆うアンデスのニット帽。色の組み合わせや編み模様に個性が表れます。",
    esText:
      "Gorro andino con orejeras. En su tejido destacan los dibujos y las combinaciones de colores.",
  },
  {
    jaTitle: "サンポーニャ",
    esTitle: "Zampoña",
    jaText:
      "長さの違う管を並べたアンデスの楽器。管の長さによって音の高さが変わります。",
    esText:
      "Instrumento andino formado por hileras de tubos de distintas longitudes. Cada tubo produce una nota.",
  },
  {
    jaTitle: "セビーチェ",
    esTitle: "Ceviche",
    jaText:
      "魚をライムの果汁で和え、唐辛子や赤玉ねぎを添える、ペルーを代表する料理です。",
    esText:
      "Un plato emblemático del Perú. Una de sus preparaciones combina pescado, limón, ají y cebolla roja.",
  },
];

export const goodsItems: GoodItem[] = [
  {
    type: "post",
    color: "#fac2bd",
    files: ["/assets/postcard0.png"],
    jaName: "ポストカード",
    esName: "Postal",
    jaDesc:
      "マリネラの白いハンカチと、波のように広がる赤いスカート。踊りの一瞬を一枚に。",
    esDesc:
      "Una postal captura el vuelo de la falda roja y el pañuelo blanco de la marinera.",
  },
  {
    type: "tote",
    color: "#a8cec0",
    files: [],
    jaName: "トートバッグ",
    esName: "Bolsa de tela",
    jaDesc:
      "アヤクーチョのレタブロを、毎日持ち歩けるトートバッグに。",
    esDesc:
      "Un retablo de Ayacucho para llevar a diario.",
  },
  {
    type: "pin",
    color: "#f8bd38",
    files: ["/assets/flower.svg"],
    jaName: "缶バッジ",
    esName: "Pin",
    jaDesc:
      "ペルーの色を胸元やバッグに添える、小さなアクセント。",
    esDesc:
      "Un toque de color para la ropa o la mochila.",
  },
  {
    type: "key",
    color: "#b9d7f0",
    files: ["/assets/bird.svg"],
    jaName: "アクリルキーホルダー",
    esName: "Llavero acrílico",
    jaDesc:
      "羽ばたくハチドリを、手のひらに収まるサイズに。",
    esDesc:
      "El colibrí del cartel, en una pieza que cabe en la palma de la mano.",
  },
  {
    type: "stick",
    color: "#fad6a8",
    files: ["/assets/flowers.svg"],
    jaName: "ステッカー",
    esName: "Stickers",
    jaDesc:
      "花々をモチーフにしたステッカー。",
    esDesc:
      "Una pequeña composición floral para llevar contigo.",
  },
  {
    type: "bag",
    color: "#f3e3cc",
    files: ["/assets/bolsas.png"],
    jaName: "紙袋",
    esName: "Bolsas de papel",
    jaDesc:
      "２枚を並べると、アンデスの女性とハチドリが向かい合います。",
    esDesc:
      "Al poner las bolsas juntas, la mujer andina y el colibrí quedan frente a frente.",
  },
];

export const specialTickets: TicketItem[] = [
  {
    num: "No. 001",
    image: "/assets/ticket0.png",
    jaName: "レタブロ",
    esName: "Retablo",
  },
  {
    num: "No. 002",
    image: "/assets/ticket1.png",
    jaName: "マリネラ",
    esName: "Marinera",
  },
  {
    num: "No. 003",
    image: "/assets/ticket2.png",
    jaName: "リャマ",
    esName: "Llama",
  },
];
