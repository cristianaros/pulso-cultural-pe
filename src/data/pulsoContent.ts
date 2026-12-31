import type {
  BilingualText,
  GoodItem,
  ImageAsset,
  PulsoSiteContent,
} from "@/types/pulso";

const CATEGORY_NAMES = {
  post: { ja: "ポストカード", es: "Postales" },
  tote: { ja: "トートバッグ", es: "Bolsas de tela" },
  pin: { ja: "缶バッジ", es: "Pines" },
  key: { ja: "アクリルキーホルダー", es: "Llaveros acrílicos" },
  stick: { ja: "ステッカー", es: "Stickers" },
  bag: { ja: "紙袋", es: "Bolsas de papel" },
} as const satisfies Record<GoodItem["category"], BilingualText>;

interface MotifDefinition {
  readonly slug: string;
  readonly asset: ImageAsset;
  readonly motifName: BilingualText;
  readonly stickerBg: `#${string}`;
  readonly pinBg: `#${string}`;
  readonly keyBg: `#${string}`;
  readonly motifStory: BilingualText;
}

/**
 * Los 12 motivos ilustrados oficiales de PULSO compartidos entre
 * Stickers (ステッカー), Pins (缶バッジ) y Llaveros acrílicos (アクリルキーホルダー).
 */
const PULSO_MOTIFS: readonly MotifDefinition[] = [
  {
    slug: "01-pulso",
    asset: {
      src: "/assets/stickers/sticker-01-pulso.webp",
      width: 760,
      height: 520,
    },
    motifName: { ja: "PULSOロゴ", es: "Logo PULSO" },
    stickerBg: "#fad6a8",
    pinBg: "#f8bd38",
    keyBg: "#b9d7f0",
    motifStory: {
      ja: "花とアンデスの階段文様をあしらった、展覧会「PULSO」のシンボルロゴデザイン。",
      es: "Diseño con el logotipo oficial de PULSO coronado por una flor andina y greca escalonada.",
    },
  },
  {
    slug: "02-llama",
    asset: {
      src: "/assets/stickers/sticker-02-llama.webp",
      width: 506,
      height: 760,
    },
    motifName: { ja: "リャマ", es: "Llama" },
    stickerBg: "#f3e3cc",
    pinBg: "#fac2bd",
    keyBg: "#a8cec0",
    motifStory: {
      ja: "色鮮やかなアンデス織りの布とポンポンで飾られた、穏やかな表情のリャマ。",
      es: "Llama andina decorada con su tradicional manta tejida y coloridos pompones de lana.",
    },
  },
  {
    slug: "03-zampona",
    asset: {
      src: "/assets/stickers/sticker-03-zampona.webp",
      width: 677,
      height: 760,
    },
    motifName: { ja: "サンポーニャ", es: "Zampoña" },
    stickerBg: "#b9d7f0",
    pinBg: "#a8cec0",
    keyBg: "#f8dfa1",
    motifStory: {
      ja: "アンデスの風を奏でる伝統楽器サンポーニャに、幾何学模様の織り帯を添えて。",
      es: "Instrumento tradicional de viento andino decorado con cinta textil en zigzag y borlas.",
    },
  },
  {
    slug: "04-chakana",
    asset: {
      src: "/assets/stickers/sticker-04-chakana.webp",
      width: 760,
      height: 673,
    },
    motifName: { ja: "アンデス文様", es: "Greca Andina" },
    stickerBg: "#f8dfa1",
    pinBg: "#b9d7f0",
    keyBg: "#fad6a8",
    motifStory: {
      ja: "アンデスの世界観を象徴する階段状の幾何学モチーフ（チャカナ）。",
      es: "Símbolo geométrico escalonado inspirado en los tejidos ancestrales de los Andes.",
    },
  },
  {
    slug: "05-emblema",
    asset: {
      src: "/assets/stickers/sticker-05-emblema.webp",
      width: 760,
      height: 518,
    },
    motifName: { ja: "展覧会エンブレム", es: "Emblema Harajuku" },
    stickerBg: "#fac2bd",
    pinBg: "#fad6a8",
    keyBg: "#f3e3cc",
    motifStory: {
      ja: "東京・原宿での開催日程（2027.3.5–3.7）を刻んだ来場記念エンブレム。",
      es: "Emblema conmemorativo con las fechas de la exposición PULSO en Harajuku, Tokio.",
    },
  },
  {
    slug: "06-flor",
    asset: {
      src: "/assets/stickers/sticker-06-flor.webp",
      width: 760,
      height: 530,
    },
    motifName: { ja: "アンデスの花", es: "Flor Andina" },
    stickerBg: "#fad6a8",
    pinBg: "#f8bd38",
    keyBg: "#fac2bd",
    motifStory: {
      ja: "レタブロの扉絵付けから着想を得た、ペルーの華やかな花モチーフ。",
      es: "Motivo floral inspirado en los trazos pintados a mano de los retablos ayacuchanos.",
    },
  },
  {
    slug: "07-machu-picchu",
    asset: {
      src: "/assets/stickers/sticker-07-machu-picchu.webp",
      width: 760,
      height: 635,
    },
    motifName: { ja: "マチュピチュ", es: "Machu Picchu" },
    stickerBg: "#a8cec0",
    pinBg: "#f3e3cc",
    keyBg: "#b9d7f0",
    motifStory: {
      ja: "黄金の太陽に照らされる、アンデスの石造りの遺跡と緑の段々畑。",
      es: "Ciudadela inca y andenes verdes iluminados por el sol de las montañas.",
    },
  },
  {
    slug: "08-chullo",
    asset: {
      src: "/assets/stickers/sticker-08-chullo.webp",
      width: 633,
      height: 760,
    },
    motifName: { ja: "チューヨ", es: "Chullo" },
    stickerBg: "#b9d7f0",
    pinBg: "#fac2bd",
    keyBg: "#f8dfa1",
    motifStory: {
      ja: "黄色いポンポンと階段文様が可愛らしい、アンデスの耳当て付きニット帽。",
      es: "Gorro tradicional andino tejido con orejeras, grecas escalonadas y pompón.",
    },
  },
  {
    slug: "09-mapa-peru",
    asset: {
      src: "/assets/stickers/sticker-09-mapa-peru.webp",
      width: 550,
      height: 760,
    },
    motifName: { ja: "ペルー地図", es: "Mapa del Perú" },
    stickerBg: "#f3e3cc",
    pinBg: "#a8cec0",
    keyBg: "#fad6a8",
    motifStory: {
      ja: "赤と白のナショナルカラーで描いた、故郷ペルーのシルエット。",
      es: "Silueta del territorio peruano vestida con los colores rojo y blanco de su bandera.",
    },
  },
  {
    slug: "10-marinera",
    asset: {
      src: "/assets/stickers/sticker-10-marinera.webp",
      width: 760,
      height: 630,
    },
    motifName: { ja: "マリネラ", es: "Marinera" },
    stickerBg: "#fac2bd",
    pinBg: "#f8dfa1",
    keyBg: "#b9d7f0",
    motifStory: {
      ja: "白いハンカチを掲げ、大きく広がる赤いスカートで舞う優雅な瞬間。",
      es: "El giro elegante del pañuelo blanco y la falda roja en plena danza de marinera.",
    },
  },
  {
    slug: "11-torito",
    asset: {
      src: "/assets/stickers/sticker-11-torito.webp",
      width: 741,
      height: 760,
    },
    motifName: { ja: "プカラの牛", es: "Torito de Pucará" },
    stickerBg: "#f8dfa1",
    pinBg: "#b9d7f0",
    keyBg: "#fac2bd",
    motifStory: {
      ja: "幸せと家内安全のお守りとして愛される、花模様の赤い陶器の牛。",
      es: "Figura tradicional de cerámica andina, símbolo de protección, felicidad y prosperidad.",
    },
  },
  {
    slug: "13-ceviche",
    asset: {
      src: "/assets/stickers/sticker-13-ceviche.webp",
      width: 651,
      height: 760,
    },
    motifName: { ja: "セビーチェ", es: "Ceviche" },
    stickerBg: "#a8cec0",
    pinBg: "#fad6a8",
    keyBg: "#a8cec0",
    motifStory: {
      ja: "ライムと赤玉ねぎ、唐辛子が彩る、ペルーを代表する一皿をイラストに。",
      es: "El plato más emblemático del Perú con limón verde, cebolla roja, ají y culantro fresco.",
    },
  },
];

const PIN_ITEMS: readonly GoodItem[] = [
  {
    id: "pin-logo",
    category: "pin",
    variant: "pin",
    bgColor: "#f1e3cf",
    assets: [{ src: "/assets/pins/pin-01-logo.webp", width: 757, height: 760 }],
    name: CATEGORY_NAMES.pin,
    description: {
      ja: "PULSOの世界観を一つの丸い缶バッジに。胸元やバッグにペルーの彩りを添えます。",
      es: "El universo de PULSO en un pin circular para llevar color peruano en la ropa o mochila.",
    },
  },
  {
    id: "pin-mapa",
    category: "pin",
    variant: "pin",
    bgColor: "#f4c9c4",
    assets: [{ src: "/assets/pins/pin-02-mapa.webp", width: 760, height: 757 }],
    name: CATEGORY_NAMES.pin,
    description: {
      ja: "PULSOの世界観を一つの丸い缶バッジに。胸元やバッグにペルーの彩りを添えます。",
      es: "El universo de PULSO en un pin circular para llevar color peruano en la ropa o mochila.",
    },
  },
  {
    id: "pin-ceviche",
    category: "pin",
    variant: "pin",
    bgColor: "#f6c6bf",
    assets: [
      { src: "/assets/pins/pin-03-ceviche.webp", width: 757, height: 760 },
    ],
    name: CATEGORY_NAMES.pin,
    description: {
      ja: "PULSOの世界観を一つの丸い缶バッジに。胸元やバッグにペルーの彩りを添えます。",
      es: "El universo de PULSO en un pin circular para llevar color peruano en la ropa o mochila.",
    },
  },
  {
    id: "pin-retablo",
    category: "pin",
    variant: "pin",
    bgColor: "#f1e3cf",
    assets: [
      { src: "/assets/pins/pin-04-retablo.webp", width: 757, height: 760 },
    ],
    name: CATEGORY_NAMES.pin,
    description: {
      ja: "PULSOの世界観を一つの丸い缶バッジに。胸元やバッグにペルーの彩りを添えます。",
      es: "El universo de PULSO en un pin circular para llevar color peruano en la ropa o mochila.",
    },
  },
  {
    id: "pin-llama",
    category: "pin",
    variant: "pin",
    bgColor: "#f4c9c4",
    assets: [
      { src: "/assets/pins/pin-05-llama.webp", width: 757, height: 760 },
    ],
    name: CATEGORY_NAMES.pin,
    description: {
      ja: "PULSOの世界観を一つの丸い缶バッジに。胸元やバッグにペルーの彩りを添えます。",
      es: "El universo de PULSO en un pin circular para llevar color peruano en la ropa o mochila.",
    },
  },
  {
    id: "pin-machu-picchu",
    category: "pin",
    variant: "pin",
    bgColor: "#b9d7f0",
    assets: [
      { src: "/assets/pins/pin-06-machu-picchu.webp", width: 757, height: 760 },
    ],
    name: CATEGORY_NAMES.pin,
    description: {
      ja: "PULSOの世界観を一つの丸い缶バッジに。胸元やバッグにペルーの彩りを添えます。",
      es: "El universo de PULSO en un pin circular para llevar color peruano en la ropa o mochila.",
    },
  },
  {
    id: "pin-marinera",
    category: "pin",
    variant: "pin",
    bgColor: "#b9d7f0",
    assets: [
      { src: "/assets/pins/pin-07-marinera.webp", width: 760, height: 752 },
    ],
    name: CATEGORY_NAMES.pin,
    description: {
      ja: "PULSOの世界観を一つの丸い缶バッジに。胸元やバッグにペルーの彩りを添えます。",
      es: "El universo de PULSO en un pin circular para llevar color peruano en la ropa o mochila.",
    },
  },
  {
    id: "pin-flor",
    category: "pin",
    variant: "pin",
    bgColor: "#f1e3cf",
    assets: [{ src: "/assets/pins/pin-08-flor.webp", width: 760, height: 760 }],
    featuredInAll: true,
    name: CATEGORY_NAMES.pin,
    description: {
      ja: "PULSOの世界観を一つの丸い缶バッジに。胸元やバッグにペルーの彩りを添えます。",
      es: "El universo de PULSO en un pin circular para llevar color peruano en la ropa o mochila.",
    },
  },
  {
    id: "pin-torito",
    category: "pin",
    variant: "pin",
    bgColor: "#a8cec0",
    assets: [
      { src: "/assets/pins/pin-09-torito.webp", width: 757, height: 760 },
    ],
    name: CATEGORY_NAMES.pin,
    description: {
      ja: "PULSOの世界観を一つの丸い缶バッジに。胸元やバッグにペルーの彩りを添えます。",
      es: "El universo de PULSO en un pin circular para llevar color peruano en la ropa o mochila.",
    },
  },
];

const KEYCHAIN_ITEMS: readonly GoodItem[] = [
  {
    id: "key-mapa",
    category: "key",
    variant: "key",
    bgColor: "#e9e2f1",
    assets: [
      { src: "/assets/keychains/key-01-mapa.webp", width: 406, height: 746 },
    ],
    name: CATEGORY_NAMES.key,
    description: {
      ja: "鍵やポーチに付けて毎日持ち歩ける、ダイカットのアクリルキーホルダー。",
      es: "Llavero acrílico troquelado para acompañar tus llaves, mochila o bolso a diario.",
    },
  },
  {
    id: "key-ceviche",
    category: "key",
    variant: "key",
    bgColor: "#e9e2f1",
    assets: [
      { src: "/assets/keychains/key-02-ceviche.webp", width: 476, height: 668 },
    ],
    name: CATEGORY_NAMES.key,
    description: {
      ja: "鍵やポーチに付けて毎日持ち歩ける、ダイカットのアクリルキーホルダー。",
      es: "Llavero acrílico troquelado para acompañar tus llaves, mochila o bolso a diario.",
    },
  },
  {
    id: "key-chullo",
    category: "key",
    variant: "key",
    bgColor: "#e9e2f1",
    assets: [
      { src: "/assets/keychains/key-03-chullo.webp", width: 422, height: 740 },
    ],
    name: CATEGORY_NAMES.key,
    description: {
      ja: "鍵やポーチに付けて毎日持ち歩ける、ダイカットのアクリルキーホルダー。",
      es: "Llavero acrílico troquelado para acompañar tus llaves, mochila o bolso a diario.",
    },
  },
  {
    id: "key-marinera",
    category: "key",
    variant: "key",
    bgColor: "#e9e2f1",
    assets: [
      {
        src: "/assets/keychains/key-04-marinera.webp",
        width: 500,
        height: 643,
      },
    ],
    name: CATEGORY_NAMES.key,
    description: {
      ja: "鍵やポーチに付けて毎日持ち歩ける、ダイカットのアクリルキーホルダー。",
      es: "Llavero acrílico troquelado para acompañar tus llaves, mochila o bolso a diario.",
    },
  },
  {
    id: "key-torito",
    category: "key",
    variant: "key",
    bgColor: "#e9e2f1",
    assets: [
      { src: "/assets/keychains/key-05-torito.webp", width: 513, height: 601 },
    ],
    name: CATEGORY_NAMES.key,
    description: {
      ja: "鍵やポーチに付けて毎日持ち歩ける、ダイカットのアクリルキーホルダー。",
      es: "Llavero acrílico troquelado para acompañar tus llaves, mochila o bolso a diario.",
    },
  },
  {
    id: "key-logo",
    category: "key",
    variant: "key",
    bgColor: "#e9e2f1",
    assets: [
      { src: "/assets/keychains/key-06-logo.webp", width: 492, height: 676 },
    ],
    name: CATEGORY_NAMES.key,
    description: {
      ja: "鍵やポーチに付けて毎日持ち歩ける、ダイカットのアクリルキーホルダー。",
      es: "Llavero acrílico troquelado para acompañar tus llaves, mochila o bolso a diario.",
    },
  },
  {
    id: "key-llama-montana",
    category: "key",
    variant: "key",
    bgColor: "#e9e2f1",
    assets: [
      {
        src: "/assets/keychains/key-07-llama-montana.webp",
        width: 487,
        height: 680,
      },
    ],
    name: CATEGORY_NAMES.key,
    description: {
      ja: "鍵やポーチに付けて毎日持ち歩ける、ダイカットのアクリルキーホルダー。",
      es: "Llavero acrílico troquelado para acompañar tus llaves, mochila o bolso a diario.",
    },
  },
  {
    id: "key-retablo",
    category: "key",
    variant: "key",
    bgColor: "#e9e2f1",
    assets: [
      { src: "/assets/keychains/key-08-retablo.webp", width: 476, height: 701 },
    ],
    name: CATEGORY_NAMES.key,
    description: {
      ja: "鍵やポーチに付けて毎日持ち歩ける、ダイカットのアクリルキーホルダー。",
      es: "Llavero acrílico troquelado para acompañar tus llaves, mochila o bolso a diario.",
    },
  },
  {
    id: "key-llama",
    category: "key",
    variant: "key",
    bgColor: "#e9e2f1",
    assets: [
      { src: "/assets/keychains/key-09-llama.webp", width: 473, height: 651 },
    ],
    featuredInAll: true,
    name: CATEGORY_NAMES.key,
    description: {
      ja: "鍵やポーチに付けて毎日持ち歩ける、ダイカットのアクリルキーホルダー。",
      es: "Llavero acrílico troquelado para acompañar tus llaves, mochila o bolso a diario.",
    },
  },
  {
    id: "key-emblema",
    category: "key",
    variant: "key",
    bgColor: "#e9e2f1",
    assets: [
      { src: "/assets/keychains/key-10-emblema.webp", width: 504, height: 660 },
    ],
    name: CATEGORY_NAMES.key,
    description: {
      ja: "鍵やポーチに付けて毎日持ち歩ける、ダイカットのアクリルキーホルダー。",
      es: "Llavero acrílico troquelado para acompañar tus llaves, mochila o bolso a diario.",
    },
  },
  {
    id: "key-flor",
    category: "key",
    variant: "key",
    bgColor: "#e9e2f1",
    assets: [
      { src: "/assets/keychains/key-11-flor.webp", width: 476, height: 689 },
    ],
    name: CATEGORY_NAMES.key,
    description: {
      ja: "鍵やポーチに付けて毎日持ち歩ける、ダイカットのアクリルキーホルダー。",
      es: "Llavero acrílico troquelado para acompañar tus llaves, mochila o bolso a diario.",
    },
  },
  {
    id: "key-machu-picchu",
    category: "key",
    variant: "key",
    bgColor: "#e9e2f1",
    assets: [
      {
        src: "/assets/keychains/key-12-machu-picchu.webp",
        width: 528,
        height: 590,
      },
    ],
    name: CATEGORY_NAMES.key,
    description: {
      ja: "鍵やポーチに付けて毎日持ち歩ける、ダイカットのアクリルキーホルダー。",
      es: "Llavero acrílico troquelado para acompañar tus llaves, mochila o bolso a diario.",
    },
  },
  {
    id: "key-zampona",
    category: "key",
    variant: "key",
    bgColor: "#e9e2f1",
    assets: [
      { src: "/assets/keychains/key-13-zampona.webp", width: 463, height: 688 },
    ],
    name: CATEGORY_NAMES.key,
    description: {
      ja: "鍵やポーチに付けて毎日持ち歩ける、ダイカットのアクリルキーホルダー。",
      es: "Llavero acrílico troquelado para acompañar tus llaves, mochila o bolso a diario.",
    },
  },
  {
    id: "key-logo-retablo",
    category: "key",
    variant: "key",
    bgColor: "#e9e2f1",
    assets: [
      {
        src: "/assets/keychains/key-14-logo-retablo.webp",
        width: 476,
        height: 701,
      },
    ],
    name: CATEGORY_NAMES.key,
    description: {
      ja: "鍵やポーチに付けて毎日持ち歩ける、ダイカットのアクリルキーホルダー。",
      es: "Llavero acrílico troquelado para acompañar tus llaves, mochila o bolso a diario.",
    },
  },
];

const NEW_STICKER_ITEMS: readonly GoodItem[] = [
  {
    id: "sticker-new-emblema",
    category: "stick",
    variant: "stick",
    bgColor: "#fad6a8",
    assets: [
      {
        src: "/assets/stickers/sticker-n-01-emblema.webp",
        width: 660,
        height: 450,
      },
    ],
    name: CATEGORY_NAMES.stick,
    description: {
      ja: "ノートやスマートフォンに貼って楽しめるダイカットステッカー。",
      es: "Sticker troquelado para personalizar libretas, laptop o celular.",
    },
  },
  {
    id: "sticker-new-marinera",
    category: "stick",
    variant: "stick",
    bgColor: "#fad6a8",
    assets: [
      {
        src: "/assets/stickers/sticker-n-02-marinera.webp",
        width: 640,
        height: 531,
      },
    ],
    name: CATEGORY_NAMES.stick,
    description: {
      ja: "ノートやスマートフォンに貼って楽しめるダイカットステッカー。",
      es: "Sticker troquelado para personalizar libretas, laptop o celular.",
    },
  },
  {
    id: "sticker-new-patron",
    category: "stick",
    variant: "stick",
    bgColor: "#fad6a8",
    assets: [
      {
        src: "/assets/stickers/sticker-n-03-patron.webp",
        width: 611,
        height: 555,
      },
    ],
    name: CATEGORY_NAMES.stick,
    description: {
      ja: "ノートやスマートフォンに貼って楽しめるダイカットステッカー。",
      es: "Sticker troquelado para personalizar libretas, laptop o celular.",
    },
  },
  {
    id: "sticker-new-logo",
    category: "stick",
    variant: "stick",
    bgColor: "#fad6a8",
    assets: [
      {
        src: "/assets/stickers/sticker-n-04-logo.webp",
        width: 657,
        height: 449,
      },
    ],
    name: CATEGORY_NAMES.stick,
    description: {
      ja: "ノートやスマートフォンに貼って楽しめるダイカットステッカー。",
      es: "Sticker troquelado para personalizar libretas, laptop o celular.",
    },
  },
  {
    id: "sticker-new-flor",
    category: "stick",
    variant: "stick",
    bgColor: "#fad6a8",
    assets: [
      {
        src: "/assets/stickers/sticker-n-05-flor.webp",
        width: 667,
        height: 465,
      },
    ],
    name: CATEGORY_NAMES.stick,
    description: {
      ja: "ノートやスマートフォンに貼って楽しめるダイカットステッカー。",
      es: "Sticker troquelado para personalizar libretas, laptop o celular.",
    },
  },
  {
    id: "sticker-new-torito",
    category: "stick",
    variant: "stick",
    bgColor: "#fad6a8",
    assets: [
      {
        src: "/assets/stickers/sticker-n-06-torito.webp",
        width: 567,
        height: 581,
      },
    ],
    name: CATEGORY_NAMES.stick,
    description: {
      ja: "ノートやスマートフォンに貼って楽しめるダイカットステッカー。",
      es: "Sticker troquelado para personalizar libretas, laptop o celular.",
    },
  },
  {
    id: "sticker-new-chakana",
    category: "stick",
    variant: "stick",
    bgColor: "#fad6a8",
    assets: [
      {
        src: "/assets/stickers/sticker-n-07-chakana.webp",
        width: 610,
        height: 539,
      },
    ],
    name: CATEGORY_NAMES.stick,
    description: {
      ja: "ノートやスマートフォンに貼って楽しめるダイカットステッカー。",
      es: "Sticker troquelado para personalizar libretas, laptop o celular.",
    },
  },
  {
    id: "sticker-new-chullo",
    category: "stick",
    variant: "stick",
    bgColor: "#fad6a8",
    assets: [
      {
        src: "/assets/stickers/sticker-n-08-chullo.webp",
        width: 514,
        height: 617,
      },
    ],
    name: CATEGORY_NAMES.stick,
    description: {
      ja: "ノートやスマートフォンに貼って楽しめるダイカットステッカー。",
      es: "Sticker troquelado para personalizar libretas, laptop o celular.",
    },
  },
  {
    id: "sticker-new-mapa",
    category: "stick",
    variant: "stick",
    bgColor: "#fad6a8",
    assets: [
      {
        src: "/assets/stickers/sticker-n-09-mapa.webp",
        width: 471,
        height: 653,
      },
    ],
    name: CATEGORY_NAMES.stick,
    description: {
      ja: "ノートやスマートフォンに貼って楽しめるダイカットステッカー。",
      es: "Sticker troquelado para personalizar libretas, laptop o celular.",
    },
  },
  {
    id: "sticker-new-ceviche",
    category: "stick",
    variant: "stick",
    bgColor: "#fad6a8",
    assets: [
      {
        src: "/assets/stickers/sticker-n-10-ceviche.webp",
        width: 474,
        height: 553,
      },
    ],
    name: CATEGORY_NAMES.stick,
    description: {
      ja: "ノートやスマートフォンに貼って楽しめるダイカットステッカー。",
      es: "Sticker troquelado para personalizar libretas, laptop o celular.",
    },
  },
  {
    id: "sticker-new-machu-picchu",
    category: "stick",
    variant: "stick",
    bgColor: "#fad6a8",
    assets: [
      {
        src: "/assets/stickers/sticker-n-11-machu-picchu.webp",
        width: 634,
        height: 529,
      },
    ],
    name: CATEGORY_NAMES.stick,
    description: {
      ja: "ノートやスマートフォンに貼って楽しめるダイカットステッカー。",
      es: "Sticker troquelado para personalizar libretas, laptop o celular.",
    },
  },
  {
    id: "sticker-new-llama",
    category: "stick",
    variant: "stick",
    bgColor: "#fad6a8",
    assets: [
      {
        src: "/assets/stickers/sticker-n-12-llama.webp",
        width: 453,
        height: 681,
      },
    ],
    name: CATEGORY_NAMES.stick,
    description: {
      ja: "ノートやスマートフォンに貼って楽しめるダイカットステッカー。",
      es: "Sticker troquelado para personalizar libretas, laptop o celular.",
    },
  },
];

const GENERATED_STICKER_ITEMS: readonly GoodItem[] = PULSO_MOTIFS.map((m) => ({
  id: `sticker-${m.slug}`,
  category: "stick",
  variant: "stick",
  bgColor: m.stickerBg,
  assets: [m.asset],
  featuredInAll: m.slug === "01-pulso",
  name: CATEGORY_NAMES.stick,
  description: {
    ja: `${m.motifStory.ja} ノートやスマートフォンに貼って楽しめるダイカットステッカー。`,
    es: `${m.motifStory.es} Versión en sticker troquelado para personalizar libretas, laptop o celular.`,
  },
}));

export const pulsoContent = {
  meta: {
    title: "PULSO | ペルー文化展",
    description:
      "ペルーの彩り、心に響く。2027.3.5(金) — 3.7(日) 10:00 – 16:00 東京デザイン専門学校 ギャラリーAMI",
  },
  header: {
    logo: {
      src: "/assets/logo-header.svg",
      width: 1130,
      height: 365,
      unoptimized: true,
    },
    logoAria: {
      ja: "PULSO 01 ホームへ戻る",
      es: "PULSO 01 Volver al inicio",
    },
    nav: [
      {
        number: "02",
        href: "#about",
        label: { ja: "PULSOとは", es: "Sobre PULSO" },
      },
      {
        number: "03",
        href: "#culture",
        label: { ja: "ペルーの文化", es: "Cultura peruana" },
      },
      {
        number: "04",
        href: "#retablo",
        label: { ja: "レタブロ", es: "Retablo" },
      },
      {
        number: "05",
        href: "#goods",
        label: { ja: "オリジナルグッズ", es: "Productos originales" },
      },
      {
        number: "06",
        href: "#special",
        label: { ja: "記念チケット", es: "Tickets conmemorativos" },
      },
      {
        number: "07",
        href: "#visit",
        label: { ja: "開催情報", es: "Exposición" },
      },
    ],
    langToggleAria: {
      ja: "スペイン語に切り替える",
      es: "Cambiar a japonés",
    },
    menuOpenAria: {
      ja: "メニューを開く",
      es: "Abrir menú",
    },
    menuCloseAria: {
      ja: "メニューを閉じる",
      es: "Cerrar menú",
    },
  },
  hero: {
    land: {
      src: "/assets/hero-land.svg",
      width: 1020,
      height: 842,
      unoptimized: true,
    },
    woman: {
      src: "/assets/hero-woman.svg",
      width: 750,
      height: 1190,
      unoptimized: true,
    },
    bird: {
      src: "/assets/bird.svg",
      width: 450,
      height: 415,
      unoptimized: true,
    },
    logo: {
      src: "/assets/logo-hero.svg",
      width: 1130,
      height: 580,
      unoptimized: true,
    },
    slogan: {
      ja: "ペルーの彩り、心に響く。",
      es: "Los colores del Perú resuenan en el corazón.",
    },
    event: {
      ja: "ペルー文化展",
      es: "Exposición de cultura peruana",
    },
    dateStart: "2027.3.5",
    dayStart: { ja: "金", es: "VIE" },
    dateEnd: "3.7",
    dayEnd: { ja: "日", es: "DOM" },
    dateTextEs: "5–7 de marzo de 2027",
    hours: "10:00 – 16:00",
    admission: { ja: "入場無料", es: "Entrada libre" },
    venue: {
      ja: "東京デザイン専門学校　ギャラリーAMI",
      es: "Tokyo Design Academy · Galería AMI",
    },
    cta: { ja: "会場へのアクセス", es: "Cómo llegar" },
  },
  about: {
    flower: {
      src: "/assets/flower.svg",
      width: 130,
      height: 122,
      unoptimized: true,
    },
    kickerPrefix: "02　/　",
    kickerLabel: { ja: "PULSOとは", es: "Sobre PULSO" },
    heading: {
      ja: "ペルーの文化を、もっと身近に。",
      es: "La cultura peruana, más cerca de ti.",
    },
    paragraphs: [
      {
        ja: "「PULSO」はスペイン語で「脈拍」や「鼓動」を意味します。",
        es: "PULSO significa pulso o latido en español.",
      },
      {
        ja: "日本で暮らす中で、故郷であるペルーの文化や魅力を、もっと多くの人に知ってもらいたいと思うようになりました。",
        es: "Desde que vivo en Japón, quiero compartir con más personas la cultura y el encanto de mi país, Perú.",
      },
      {
        ja: "伝統工芸品「レタブロ」をはじめ、ペルーの自然や踊り、暮らしの中に息づく色彩やモチーフを、イラストやグラフィックデザインを通して表現しました。",
        es: "A través de la ilustración y el diseño gráfico, reinterpreté los colores y motivos de la naturaleza, las danzas y la vida cotidiana del Perú, con especial atención al retablo tradicional.",
      },
      {
        ja: "この展示を通して、ペルーの文化を少しでも身近に感じていただけたらうれしいです。",
        es: "Espero que esta exposición te acerque un poco más a la cultura peruana.",
      },
    ],
  },
  culture: {
    kickerPrefix: "03　/　",
    kickerLabel: { ja: "ペルーの文化", es: "Cultura peruana" },
    heading: {
      ja: "絵でめぐるペルー",
      es: "Un recorrido ilustrado por el Perú",
    },
    intro: {
      ja: "ペルーの自然や伝統、暮らしの中から、今回のデザインのモチーフとなったものをご紹介します。",
      es: "Descubre los elementos de la naturaleza, las tradiciones y la vida cotidiana que inspiraron estos diseños.",
    },
    scenes: [
      {
        id: "marinera",
        asset: {
          src: "/assets/culture-marinera.webp",
          width: 840,
          height: 630,
        },
        alt: "Marinera",
        title: { ja: "マリネラ", es: "Marinera" },
        description: {
          ja: "白いハンカチを手に、二人が視線やステップを交わしながら恋の駆け引きを表現するペルーの伝統舞踊です。",
          es: "Danza peruana en la que la pareja expresa el cortejo con miradas, pasos y pañuelos blancos.",
        },
      },
      {
        id: "llama",
        asset: { src: "/assets/culture-llama.webp", width: 840, height: 630 },
        alt: "Llama",
        title: { ja: "リャマ", es: "Llama" },
        description: {
          ja: "アンデスの高地に暮らす動物。古くから荷物を運ぶなど、人々の暮らしを支えてきました。",
          es: "Animal de los Andes que desde tiempos antiguos acompaña a las comunidades en el transporte de carga.",
        },
      },
      {
        id: "retablo",
        asset: { src: "/assets/culture-retablo.webp", width: 840, height: 630 },
        alt: "Retablo",
        title: { ja: "レタブロ", es: "Retablo" },
        description: {
          ja: "色鮮やかな扉の奥に、人々の暮らしや祭り、信仰の風景が広がるペルーの伝統工芸品です。",
          es: "Artesanía peruana que tras sus coloridas puertas representa la vida cotidiana, las fiestas y las creencias.",
        },
      },
    ],
    exploreRetabloCta: {
      ja: "レタブロについてもっと見る",
      es: "Descubrir el retablo",
    },
    details: [
      {
        id: "machu-picchu",
        title: { ja: "マチュピチュ", es: "Machu Picchu" },
        description: {
          ja: "アンデスの山々に囲まれたインカの遺跡です。",
          es: "Sitio arqueológico inca rodeado de montañas andinas.",
        },
      },
      {
        id: "torito-pucara",
        title: { ja: "プカラの牛", es: "Torito de Pucará" },
        description: {
          ja: "家族の幸せを願い、家の屋根に飾られる陶器の牛です。",
          es: "Figura de cerámica que se coloca en los techos para desear bienestar a la familia.",
        },
      },
      {
        id: "chullo",
        title: { ja: "チューヨ", es: "Chullo" },
        description: {
          ja: "耳まで暖かく包む、アンデスの伝統的なニット帽です。",
          es: "Gorro tejido tradicional andino que protege también las orejas.",
        },
      },
      {
        id: "zampona",
        title: { ja: "サンポーニャ", es: "Zampoña" },
        description: {
          ja: "長さの異なる管を並べたアンデスの吹奏楽器です。",
          es: "Instrumento de viento andino hecho con tubos de distinta longitud.",
        },
      },
      {
        id: "ceviche",
        title: { ja: "セビーチェ", es: "Ceviche" },
        description: {
          ja: "魚介をライムの果汁などでマリネしたペルー料理です。",
          es: "Plato peruano de pescado o mariscos marinados con jugo de limón y otros ingredientes.",
        },
      },
    ],
  },
  retablo: {
    photos: [
      {
        id: "retablo-01",
        asset: {
          src: "/assets/retablo/retablo-01.webp",
          width: 920,
          height: 940,
        },
        alt: {
          ja: "レタブロ 正面（扉を閉じた状態）",
          es: "Retablo de frente con puertas cerradas",
        },
      },
      {
        id: "retablo-02",
        asset: {
          src: "/assets/retablo/retablo-02.webp",
          width: 920,
          height: 940,
        },
        alt: {
          ja: "レタブロ 正面（扉を開いた状態）",
          es: "Retablo de frente con puertas abiertas",
        },
      },
      {
        id: "retablo-03",
        asset: {
          src: "/assets/retablo/retablo-03.webp",
          width: 508,
          height: 860,
        },
        alt: { ja: "レタブロ 右側面", es: "Retablo · vista derecha cerrada" },
      },
      {
        id: "retablo-04",
        asset: {
          src: "/assets/retablo/retablo-04.webp",
          width: 468,
          height: 860,
        },
        alt: { ja: "レタブロ 左側面", es: "Retablo · vista izquierda cerrada" },
      },
      {
        id: "retablo-05",
        asset: {
          src: "/assets/retablo/retablo-05.webp",
          width: 631,
          height: 860,
        },
        alt: {
          ja: "レタブロ 左斜め（開いた状態）",
          es: "Retablo · ángulo izquierdo abierto",
        },
      },
      {
        id: "retablo-06",
        asset: {
          src: "/assets/retablo/retablo-06.webp",
          width: 682,
          height: 860,
        },
        alt: {
          ja: "レタブロ 右斜め（開いた状態）",
          es: "Retablo · ángulo derecho abierto",
        },
      },
      {
        id: "retablo-07",
        asset: {
          src: "/assets/retablo/retablo-07.webp",
          width: 539,
          height: 860,
        },
        alt: {
          ja: "レタブロ 背面 PULSOロゴ",
          es: "Retablo · parte posterior con logo PULSO",
        },
      },
      {
        id: "retablo-08",
        asset: {
          src: "/assets/retablo/retablo-08.webp",
          width: 494,
          height: 860,
        },
        alt: {
          ja: "レタブロ 背面斜め上",
          es: "Retablo · vista posterior superior",
        },
      },
      {
        id: "retablo-09",
        asset: {
          src: "/assets/retablo/retablo-09.webp",
          width: 514,
          height: 860,
        },
        alt: {
          ja: "レタブロ 背面左斜め",
          es: "Retablo · vista posterior lateral",
        },
      },
      {
        id: "retablo-10",
        asset: {
          src: "/assets/retablo/retablo-10.webp",
          width: 700,
          height: 815,
        },
        alt: {
          ja: "レタブロ 背面（両扉を開いた状態）",
          es: "Retablo · parte posterior con puertas abiertas",
        },
      },
      {
        id: "retablo-11",
        asset: {
          src: "/assets/retablo/retablo-11.webp",
          width: 762,
          height: 860,
        },
        alt: {
          ja: "レタブロ 背面左扉",
          es: "Retablo · parte posterior con puerta izquierda abierta",
        },
      },
      {
        id: "retablo-12",
        asset: {
          src: "/assets/retablo/retablo-12.webp",
          width: 740,
          height: 848,
        },
        alt: {
          ja: "レタブロ 背面右扉",
          es: "Retablo · parte posterior con puerta derecha abierta",
        },
      },
    ],
    caption: "AYACUCHO\u3000/\u3000PERÚ",
    kickerPrefix: "04\u3000/\u3000",
    kickerLabel: { ja: "レタブロ", es: "Retablo" },
    heading: {
      ja: "小さな箱の中の物語",
      es: "Una historia dentro de una pequeña caja",
    },
    paragraphs: [
      {
        ja: "ペルーのアヤクーチョ地方に伝わる「レタブロ」は、木箱の中に人々の暮らしや祭り、信仰などを立体的に表現する伝統工芸品です。",
        es: "El retablo es una artesanía tradicional de Ayacucho que representa en una caja de madera escenas de la vida cotidiana, las fiestas y la fe.",
      },
      {
        ja: "アヤクーチョのレタブロに着想を得て、PULSOの色やモチーフを取り入れた作品を制作しました。",
        es: "Me inspiré en el retablo ayacuchano para crear una pieza con los colores y motivos de PULSO.",
      },
      {
        ja: "花のモチーフで彩られた扉を開くと、星に照らされたキリスト降誕の場面が広がります。イラストを重ねることで、奥行きのある小さな世界を表現しました。",
        es: "Tras las puertas florales aparece el nacimiento de Jesús bajo una estrella. Superpuse ilustraciones para dar profundidad a este pequeño mundo.",
      },
    ],
    openDoorsLabel: { ja: "扉を開く", es: "Abrir puertas" },
    closeDoorsLabel: { ja: "扉を閉じる", es: "Cerrar puertas" },
    zoomLabel: { ja: "写真を拡大する", es: "Ampliar foto" },
    prevPhotoAria: { ja: "前の写真", es: "Foto anterior" },
    nextPhotoAria: { ja: "次の写真", es: "Foto siguiente" },
  },
  goods: {
    kickerPrefix: "05　/　",
    kickerLabel: { ja: "オリジナルグッズ", es: "Productos originales" },
    heading: {
      ja: "日常に、ペルーの彩りを。",
      es: "Los colores del Perú en tu día a día",
    },
    categories: [
      { id: "all", label: { ja: "すべて", es: "Todos" } },
      { id: "post", label: CATEGORY_NAMES.post },
      { id: "tote", label: CATEGORY_NAMES.tote },
      { id: "pin", label: CATEGORY_NAMES.pin },
      { id: "key", label: CATEGORY_NAMES.key },
      { id: "stick", label: CATEGORY_NAMES.stick },
      { id: "bag", label: CATEGORY_NAMES.bag },
    ],
    items: [
      {
        id: "postcard-peru-marinera",
        category: "post",
        variant: "post",
        bgColor: "#fac2bd",
        assets: [
          {
            src: "/assets/postcards/postcard-01-peru-marinera.webp",
            width: 568,
            height: 840,
          },
        ],
        featuredInAll: true,
        name: CATEGORY_NAMES.post,
        description: {
          ja: "赤いスカートが波打つ、ペルーを象徴するマリネラの一枚。",
          es: "La marinera de falda roja que resume el espíritu del Perú.",
        },
      },
      {
        id: "postcard-llama-machu-picchu",
        category: "post",
        variant: "post",
        bgColor: "#fac2bd",
        assets: [
          {
            src: "/assets/postcards/postcard-02-llama-machu-picchu.webp",
            width: 568,
            height: 840,
          },
        ],
        name: CATEGORY_NAMES.post,
        description: {
          ja: "アンデスの山々を背に歩くリャマと、マチュピチュの風景。",
          es: "Una llama paseando frente a los Andes y Machu Picchu.",
        },
      },
      {
        id: "postcard-retablo",
        category: "post",
        variant: "post",
        bgColor: "#fac2bd",
        assets: [
          {
            src: "/assets/postcards/postcard-04-retablo.webp",
            width: 568,
            height: 840,
          },
        ],
        name: CATEGORY_NAMES.post,
        description: {
          ja: "花模様に囲まれた、アヤクーチョのレタブロの降誕の場面。",
          es: "El retablo ayacuchano de la natividad rodeado de flores.",
        },
      },
      {
        id: "postcard-reverso",
        category: "post",
        variant: "post",
        bgColor: "#fac2bd",
        assets: [
          {
            src: "/assets/postcards/postcard-03-reverso.webp",
            width: 567,
            height: 840,
          },
        ],
        name: CATEGORY_NAMES.post,
        description: {
          ja: "裏面（全種共通）",
          es: "Reverso común a todos los diseños",
        },
      },
      {
        id: "tote-logo",
        category: "tote",
        variant: "tote",
        bgColor: "#a8cec0",
        assets: [
          {
            src: "/assets/totebags/tote-01-logo.webp",
            width: 313,
            height: 580,
          },
        ],
        featuredInAll: true,
        name: CATEGORY_NAMES.tote,
        description: {
          ja: "花とアンデスの階段文様をあしらったPULSOロゴのトートバッグ。",
          es: "Bolsa de tela con el logo de PULSO, la flor y la greca andina.",
        },
      },
      {
        id: "tote-llama",
        category: "tote",
        variant: "tote",
        bgColor: "#a8cec0",
        assets: [
          {
            src: "/assets/totebags/tote-02-llama-machu-picchu.webp",
            width: 313,
            height: 580,
          },
        ],
        name: CATEGORY_NAMES.tote,
        description: {
          ja: "アンデスの山とマチュピチュを背にしたリャマのトートバッグ。",
          es: "Bolsa de tela con una llama frente a los Andes y Machu Picchu.",
        },
      },
      {
        id: "tote-marinera",
        category: "tote",
        variant: "tote",
        bgColor: "#a8cec0",
        assets: [
          {
            src: "/assets/totebags/tote-03-marinera.webp",
            width: 313,
            height: 580,
          },
        ],
        name: CATEGORY_NAMES.tote,
        description: {
          ja: "赤いスカートを広げて踊るマリネラのトートバッグ。",
          es: "Bolsa de tela con la marinera y su falda roja en pleno baile.",
        },
      },
      ...PIN_ITEMS,
      ...KEYCHAIN_ITEMS,
      ...GENERATED_STICKER_ITEMS,
      ...NEW_STICKER_ITEMS,
      {
        id: "paper-bags",
        category: "bag",
        variant: "bag",
        bgColor: "#f3e3cc",
        assets: [{ src: "/assets/bolsas.webp", width: 1200, height: 800 }],
        featuredInAll: true,
        name: CATEGORY_NAMES.bag,
        description: {
          ja: "２枚を並べると、アンデスの女性とハチドリが向かい合います。",
          es: "Al poner las bolsas juntas, la mujer andina y el colibrí quedan frente a frente.",
        },
      },
    ],
    note: {
      ja: "※ 画像はデザインイメージです。",
      es: "Imágenes de referencia de la colección.",
    },
    modalReferenceNote: {
      ja: "※ 画像はデザインイメージです。",
      es: "Vista de diseño · Imagen de referencia",
    },
    viewBackLabel: {
      ja: "裏面デザインを見る",
      es: "Ver reverso",
    },
    viewFrontLabel: {
      ja: "表面デザインに戻る",
      es: "Volver al frente",
    },
    backAltSuffix: {
      ja: "裏面デザイン",
      es: "Reverso",
    },
  },
  special: {
    kickerPrefix: "06　/　",
    kickerLabel: { ja: "記念チケット", es: "Tickets conmemorativos" },
    heading: {
      ja: "来場記念チケット",
      es: "Tickets conmemorativos",
    },
    description: {
      ja: "レタブロ、マリネラ、リャマをモチーフに、3種類の記念チケットをデザインしました。ペルーの文化や魅力を、一枚のチケットに込めています。",
      es: "Diseñé tres tickets inspirados en el retablo, la marinera y la llama. Cada uno reúne en una pequeña pieza gráfica parte del encanto del Perú.",
    },
    desktopHint: {
      ja: "カーソルを合わせると裏面が見られます",
      es: "Pasa el cursor para ver el reverso",
    },
    mobileHint: {
      ja: "タップで裏面を見る・スワイプで絵柄を切り替える",
      es: "Toca para girar · Desliza para cambiar",
    },
    sideFront: { ja: "表面", es: "Frente" },
    sideBack: { ja: "裏面", es: "Reverso" },
    backKicker: "PULSOとは？",
    backBody: {
      ja: "「PULSO」はスペイン語で「鼓動」を意味します。ペルーの文化や人々の温かさを、デザインを通じて日本に届けるプロジェクトです。",
      es: "PULSO significa «latido» en español. Un proyecto que acerca a Japón la cultura peruana y la calidez de su gente a través del diseño.",
    },
    backThanks: {
      ja: "ご来場ありがとうございました。",
      es: "Muchas gracias por tu visita.",
    },
    prevAria: { ja: "前のチケット", es: "Ticket anterior" },
    nextAria: { ja: "次のチケット", es: "Siguiente ticket" },
    tickets: [
      {
        id: "ticket-01",
        numberLabel: "01 / 03",
        asset: { src: "/assets/ticket0.webp", width: 272, height: 563 },
        name: { ja: "レタブロ", es: "Retablo" },
      },
      {
        id: "ticket-02",
        numberLabel: "02 / 03",
        asset: { src: "/assets/ticket1.webp", width: 272, height: 563 },
        name: { ja: "マリネラ", es: "Marinera" },
      },
      {
        id: "ticket-03",
        numberLabel: "03 / 03",
        asset: { src: "/assets/ticket2.webp", width: 272, height: 563 },
        name: { ja: "リャマ", es: "Llama" },
      },
    ],
  },
  visit: {
    kickerPrefix: "07　/　",
    kickerLabel: { ja: "開催情報", es: "Exposición" },
    heading: {
      ja: "開催情報",
      es: "Exposición",
    },
    dateRange: {
      ja: "2027.3.5（金）— 3.7（日）",
      es: "5–7 de marzo de 2027",
    },
    hours: "10:00 – 16:00",
    admission: { ja: "入場無料", es: "Entrada libre" },
    school: { ja: "東京デザイン専門学校", es: "Tokyo Design Academy" },
    gallery: {
      ja: "1号館 1階　ギャラリーAMI",
      es: "Edificio 1 · Planta baja · Galería AMI",
    },
    address: {
      ja: "〒151-0051 東京都渋谷区千駄ヶ谷3-62-8",
      es: "3-62-8 Sendagaya, Shibuya, Tokio 151-0051",
    },
    access: {
      ja: "JR原宿駅 竹下口から徒歩3分",
      es: "3 min a pie desde la salida Takeshita de la estación JR Harajuku",
    },
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=東京都渋谷区千駄ヶ谷3-62-8+東京デザイン専門学校",
    mapsCta: { ja: "Googleマップで開く", es: "Abrir en Google Maps" },
  },
  footer: {
    copyright: "© 2027 PULSO",
  },
  dialog: {
    closeAria: { ja: "閉じる", es: "Cerrar" },
    prevImageAria: { ja: "前の画像", es: "Imagen anterior" },
    nextImageAria: { ja: "次の画像", es: "Imagen siguiente" },
    prevCategoryLabel: { ja: "前のグッズ", es: "Anterior" },
    nextCategoryLabel: { ja: "次のグッズ", es: "Siguiente" },
    prevCategoryAria: { ja: "前のグッズ", es: "Categoría anterior" },
    nextCategoryAria: { ja: "次のグッズ", es: "Siguiente categoría" },
  },
} satisfies PulsoSiteContent;
