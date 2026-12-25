import type { ImageAsset, PulsoSiteContent } from "@/types/pulso";

const STICKER_BACK_ASSET: ImageAsset = {
  src: "/assets/stickers/sticker-back.webp",
  width: 760,
  height: 692,
};

export const pulsoContent = {
  meta: {
    title: "PULSO | ペルー文化展",
    description:
      "ペルーの彩り、心に響く。2027.3.5(金) — 3.7(日) 10:00 – 16:00 東京デザイン専門学校 ギャラリーAMI ｜ Alessandra Kohatsu",
  },
  header: {
    logo: {
      src: "/assets/logo-header.svg",
      width: 1130,
      height: 365,
      unoptimized: true,
    },
    nav: [
      { href: "#about", label: { ja: "PULSOとは", es: "PULSO" } },
      { href: "#culture", label: { ja: "文化", es: "Cultura" } },
      { href: "#retablo", label: { ja: "レタブロ", es: "Retablo" } },
      { href: "#goods", label: { ja: "グッズ", es: "Colección" } },
      { href: "#special", label: { ja: "記念券", es: "Tickets" } },
      { href: "#visit", label: { ja: "開催情報", es: "Visita" } },
    ],
    langInitialAria: "Cambiar idioma",
    langToggleAria: {
      ja: "Cambiar a español",
      es: "日本語に切り替える",
    },
    menuAria: "Menu",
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
      es: "EXPOSICIÓN DE CULTURA PERUANA",
    },
    dateStart: "2027.3.5",
    dayStart: { ja: "金", es: "VIE" },
    dateEnd: "3.7",
    dayEnd: { ja: "日", es: "DOM" },
    hours: "10:00 – 16:00",
    admission: { ja: "入場無料", es: "Entrada libre" },
    venue: {
      ja: "東京デザイン専門学校 ギャラリーAMI",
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
    kicker: "02\u3000/\u3000ABOUT",
    heading: {
      ja: "伝統を、もっと身近に。",
      es: "La tradición, más cerca.",
    },
    lead: {
      ja: "「PULSO」はスペイン語で「鼓動」を意味します。",
      es: "PULSO significa «latido» en español.",
    },
    body: {
      ja: "日本で故郷のペルーについて話すと、よくマチュピチュやリャマの話になります。私が伝えたいのは、その先にある日々の暮らしです。お祭りの色彩、踊りのリズム、人々の温かさを、イラストと身近な雑貨に込めました。",
      es: "Cuando hablo de mi país en Japón, solemos empezar por Machu Picchu y las llamas. Quise contar también cómo se vive en el Perú. En mis ilustraciones y objetos cotidianos reúno los colores de las fiestas, el ritmo de la danza y la calidez de la gente.",
    },
    author: "Alessandra Kohatsu",
  },
  culture: {
    kicker: "03\u3000/\u3000CULTURE",
    heading: {
      ja: "絵でめぐるペルー",
      es: "Un recorrido ilustrado por el Perú",
    },
    scenes: [
      {
        id: "marinera",
        asset: { src: "/assets/culture-marinera.webp", width: 228, height: 170 },
        alt: "Marinera",
        title: { ja: "マリネラ", es: "Marinera" },
        description: {
          ja: "白いハンカチを手に、二人が近づいたり離れたり。視線と足どりで気持ちを伝える踊りです。",
          es: "Con pañuelos blancos, dos bailarines se acercan y se alejan. Sus miradas y sus pasos cuentan una historia de cortejo.",
        },
      },
      {
        id: "llama",
        asset: { src: "/assets/culture-llama.webp", width: 228, height: 170 },
        alt: "Llama",
        title: { ja: "リャマ", es: "Llama" },
        description: {
          ja: "アンデスの高地で、古くから人々と暮らし、山道で荷物を運んできた動物です。",
          es: "Compañera de las comunidades andinas, la llama ha transportado cargas por los caminos de montaña durante generaciones.",
        },
      },
      {
        id: "retablo",
        asset: { src: "/assets/culture-retablo.webp", width: 228, height: 170 },
        alt: "Retablo",
        title: { ja: "レタブロ", es: "Retablo" },
        description: {
          ja: "扉の向こうに広がる、小さな人形たちの世界。私がこの展覧会の中心に選んだ工芸品です。",
          es: "Tras las puertas de una caja se abre un mundo en miniatura. Elegí esta artesanía como pieza central de la exposición.",
        },
      },
    ],
    details: [
      {
        id: "machu-picchu",
        title: { ja: "マチュピチュ", es: "Machu Picchu" },
        description: {
          ja: "アンデスの山々に囲まれたインカの遺跡。斜面に沿って石造りの建物や段々畑が連なります。",
          es: "En esta ciudad inca, las construcciones de piedra y los andenes siguen las pendientes de la montaña.",
        },
      },
      {
        id: "torito-pucara",
        title: { ja: "プカラの牛", es: "Torito de Pucará" },
        description: {
          ja: "家族の幸せや家の守りを願い、屋根に飾られる陶器の牛です。",
          es: "Estas figuras de cerámica se colocan en los tejados como símbolo de protección y prosperidad.",
        },
      },
      {
        id: "chullo",
        title: { ja: "チューヨ", es: "Chullo" },
        description: {
          ja: "耳まで覆うアンデスのニット帽。色の組み合わせや編み模様に個性が表れます。",
          es: "Gorro andino con orejeras. En su tejido destacan los dibujos y las combinaciones de colores.",
        },
      },
      {
        id: "zampona",
        title: { ja: "サンポーニャ", es: "Zampoña" },
        description: {
          ja: "長さの違う管を並べたアンデスの楽器。管の長さによって音の高さが変わります。",
          es: "Instrumento andino formado por hileras de tubos de distintas longitudes. Cada tubo produce una nota.",
        },
      },
      {
        id: "ceviche",
        title: { ja: "セビーチェ", es: "Ceviche" },
        description: {
          ja: "魚をライムの果汁で和え、唐辛子や赤玉ねぎを添える、ペルーを代表する料理です。",
          es: "Un plato emblemático del Perú. Una de sus preparaciones combina pescado, limón, ají y cebolla roja.",
        },
      },
    ],
  },
  retablo: {
    illustration: {
      src: "/assets/retablo.svg",
      width: 958,
      height: 810,
      unoptimized: true,
    },
    caption: "AYACUCHO\u3000/\u3000PERÚ",
    kicker: "04\u3000/\u3000RETABLO",
    heading: {
      ja: "小さな箱の中の物語",
      es: "Historias dentro de una caja",
    },
    paragraphs: [
      {
        ja: "ペルーのアヤクーチョ地方に伝わるレタブロは、木箱の中に暮らしや祭り、信仰を立体的に表現する工芸品です。",
        es: "El retablo ayacuchano representa escenas de la vida cotidiana, las fiestas y la fe dentro de una caja de madera.",
      },
      {
        ja: "小さな空間にいくつもの物語が広がるところに惹かれました。このイラストに描いたのは、星に照らされたキリスト降誕の場面です。",
        es: "Me fascinó cuántas historias caben en tan poco espacio. Para esta ilustración elegí un nacimiento iluminado por una estrella.",
      },
    ],
  },
  goods: {
    kicker: "05\u3000/\u3000GOODS",
    heading: {
      ja: "日常に、ペルーの彩りを。",
      es: "Los colores del Perú en tu día a día",
    },
    categories: [
      { id: "all", label: { ja: "すべて", es: "Todo" } },
      { id: "post", label: { ja: "ポストカード", es: "Postal" } },
      { id: "tote", label: { ja: "トートバッグ", es: "Bolsa de tela" } },
      { id: "pin", label: { ja: "缶バッジ", es: "Pin" } },
      { id: "key", label: { ja: "アクリルキーホルダー", es: "Llavero acrílico" } },
      { id: "stick", label: { ja: "ステッカー", es: "Stickers" } },
      { id: "bag", label: { ja: "紙袋", es: "Bolsas de papel" } },
    ],
    items: [
      {
        id: "postcard",
        category: "post",
        variant: "post",
        bgColor: "#fac2bd",
        assets: [{ src: "/assets/postcard0.webp", width: 567, height: 840 }],
        name: { ja: "ポストカード", es: "Postal" },
        description: {
          ja: "マリネラの白いハンカチと、波のように広がる赤いスカート。踊りの一瞬を一枚に。",
          es: "Una postal captura el vuelo de la falda roja y el pañuelo blanco de la marinera.",
        },
      },
      {
        id: "tote",
        category: "tote",
        variant: "tote",
        bgColor: "#a8cec0",
        assets: [],
        name: { ja: "トートバッグ", es: "Bolsa de tela" },
        description: {
          ja: "アヤクーチョのレタブロを、毎日持ち歩けるトートバッグに。",
          es: "Un retablo de Ayacucho para llevar a diario.",
        },
      },
      {
        id: "pin",
        category: "pin",
        variant: "pin",
        bgColor: "#f8bd38",
        assets: [
          {
            src: "/assets/flower.svg",
            width: 130,
            height: 122,
            unoptimized: true,
          },
        ],
        name: { ja: "缶バッジ", es: "Pin" },
        description: {
          ja: "ペルーの色を胸元やバッグに添える、小さなアクセント。",
          es: "Un toque de color para la ropa o la mochila.",
        },
      },
      {
        id: "keychain",
        category: "key",
        variant: "key",
        bgColor: "#b9d7f0",
        assets: [
          {
            src: "/assets/bird.svg",
            width: 450,
            height: 415,
            unoptimized: true,
          },
        ],
        name: { ja: "アクリルキーホルダー", es: "Llavero acrílico" },
        description: {
          ja: "羽ばたくハチドリを、手のひらに収まるサイズに。",
          es: "El colibrí del cartel, en una pieza que cabe en la palma de la mano.",
        },
      },
      /* --- 12 Diseños Oficiales de Stickers PULSO --- */
      {
        id: "sticker-01-pulso",
        category: "stick",
        variant: "stick",
        bgColor: "#fad6a8",
        assets: [
          {
            src: "/assets/stickers/sticker-01-pulso.webp",
            width: 760,
            height: 520,
          },
        ],
        backAsset: STICKER_BACK_ASSET,
        name: { ja: "ステッカー · PULSOロゴ", es: "Sticker · Logo PULSO" },
        description: {
          ja: "花とアンデスの階段文様をあしらった、PULSOロゴのダイカットステッカー。",
          es: "Sticker troquelado con el logotipo de PULSO, flor andina y greca escalonada.",
        },
      },
      {
        id: "sticker-02-llama",
        category: "stick",
        variant: "stick",
        bgColor: "#f3e3cc",
        assets: [
          {
            src: "/assets/stickers/sticker-02-llama.webp",
            width: 506,
            height: 760,
          },
        ],
        backAsset: STICKER_BACK_ASSET,
        name: { ja: "ステッカー · リャマ", es: "Sticker · Llama" },
        description: {
          ja: "色鮮やかな織り布とポンポンで飾られた、穏やかな表情のリャマ。",
          es: "Llama andina decorada con su tradicional manta tejida y pompones de lana.",
        },
      },
      {
        id: "sticker-03-zampona",
        category: "stick",
        variant: "stick",
        bgColor: "#b9d7f0",
        assets: [
          {
            src: "/assets/stickers/sticker-03-zampona.webp",
            width: 677,
            height: 760,
          },
        ],
        backAsset: STICKER_BACK_ASSET,
        name: { ja: "ステッカー · サンポーニャ", es: "Sticker · Zampoña" },
        description: {
          ja: "アンデスの風を奏でる伝統楽器サンポーニャに、幾何学模様の帯を添えて。",
          es: "Instrumento tradicional de viento andino decorado con cinta textil y borlas.",
        },
      },
      {
        id: "sticker-04-chakana",
        category: "stick",
        variant: "stick",
        bgColor: "#f8dfa1",
        assets: [
          {
            src: "/assets/stickers/sticker-04-chakana.webp",
            width: 760,
            height: 673,
          },
        ],
        backAsset: STICKER_BACK_ASSET,
        name: { ja: "ステッカー · アンデス文様", es: "Sticker · Greca Andina" },
        description: {
          ja: "アンデスの世界観を象徴する階段状の幾何学モチーフを配したステッカー。",
          es: "Símbolo geométrico escalonado inspirado en los tejidos tradicionales de los Andes.",
        },
      },
      {
        id: "sticker-05-emblema",
        category: "stick",
        variant: "stick",
        bgColor: "#fac2bd",
        assets: [
          {
            src: "/assets/stickers/sticker-05-emblema.webp",
            width: 760,
            height: 518,
          },
        ],
        backAsset: STICKER_BACK_ASSET,
        name: {
          ja: "ステッカー · 展覧会エンブレム",
          es: "Sticker · Emblema Harajuku",
        },
        description: {
          ja: "東京・原宿での開催日程（2027.3.5–3.7）を刻んだ、来場記念デザインのステッカー。",
          es: "Sello conmemorativo con las fechas de la exposición PULSO en Harajuku, Tokio.",
        },
      },
      {
        id: "sticker-06-flor",
        category: "stick",
        variant: "stick",
        bgColor: "#fad6a8",
        assets: [
          {
            src: "/assets/stickers/sticker-06-flor.webp",
            width: 760,
            height: 530,
          },
        ],
        backAsset: STICKER_BACK_ASSET,
        name: { ja: "ステッカー · アンデスの花", es: "Sticker · Flor Andina" },
        description: {
          ja: "レタブロの絵付けから着想を得た、華やかな花モチーフのステッカー。",
          es: "Motivo floral inspirado en los trazos pintados a mano de los retablos ayacuchanos.",
        },
      },
      {
        id: "sticker-07-machu-picchu",
        category: "stick",
        variant: "stick",
        bgColor: "#a8cec0",
        assets: [
          {
            src: "/assets/stickers/sticker-07-machu-picchu.webp",
            width: 760,
            height: 635,
          },
        ],
        backAsset: STICKER_BACK_ASSET,
        name: { ja: "ステッカー · マチュピチュ", es: "Sticker · Machu Picchu" },
        description: {
          ja: "黄金の太陽に照らされる、アンデスの石造りの遺跡と緑の段々畑。",
          es: "Ciudadela inca y andenes verdes iluminados por el sol de las montañas.",
        },
      },
      {
        id: "sticker-08-chullo",
        category: "stick",
        variant: "stick",
        bgColor: "#b9d7f0",
        assets: [
          {
            src: "/assets/stickers/sticker-08-chullo.webp",
            width: 633,
            height: 760,
          },
        ],
        backAsset: STICKER_BACK_ASSET,
        name: { ja: "ステッカー · チューヨ", es: "Sticker · Chullo" },
        description: {
          ja: "黄色いポンポンと階段文様が可愛らしい、アンデスの耳当て付きニット帽。",
          es: "Gorro tradicional andino tejido con orejeras, grecas escalonadas y pompón.",
        },
      },
      {
        id: "sticker-09-mapa-peru",
        category: "stick",
        variant: "stick",
        bgColor: "#f3e3cc",
        assets: [
          {
            src: "/assets/stickers/sticker-09-mapa-peru.webp",
            width: 550,
            height: 760,
          },
        ],
        backAsset: STICKER_BACK_ASSET,
        name: { ja: "ステッカー · ペルー地図", es: "Sticker · Mapa del Perú" },
        description: {
          ja: "赤と白のナショナルカラーで描いた、故郷ペルーのシルエット。",
          es: "Silueta del territorio peruano vestida con los colores rojo y blanco de su bandera.",
        },
      },
      {
        id: "sticker-10-marinera",
        category: "stick",
        variant: "stick",
        bgColor: "#fac2bd",
        assets: [
          {
            src: "/assets/stickers/sticker-10-marinera.webp",
            width: 760,
            height: 630,
          },
        ],
        backAsset: STICKER_BACK_ASSET,
        name: { ja: "ステッカー · マリネラ", es: "Sticker · Marinera" },
        description: {
          ja: "白いハンカチを掲げ、大きく広がる赤いスカートで舞う優雅な瞬間。",
          es: "El giro elegante del pañuelo blanco y la falda roja en plena danza de marinera.",
        },
      },
      {
        id: "sticker-11-torito",
        category: "stick",
        variant: "stick",
        bgColor: "#f8dfa1",
        assets: [
          {
            src: "/assets/stickers/sticker-11-torito.webp",
            width: 741,
            height: 760,
          },
        ],
        backAsset: STICKER_BACK_ASSET,
        name: {
          ja: "ステッカー · プカラの牛",
          es: "Sticker · Torito de Pucará",
        },
        description: {
          ja: "幸せと家内安全のお守りとして愛される、花模様の赤い陶器の牛。",
          es: "Figura tradicional de cerámica andina, símbolo de protección, felicidad y prosperidad.",
        },
      },
      {
        id: "sticker-13-ceviche",
        category: "stick",
        variant: "stick",
        bgColor: "#a8cec0",
        assets: [
          {
            src: "/assets/stickers/sticker-13-ceviche.webp",
            width: 651,
            height: 760,
          },
        ],
        backAsset: STICKER_BACK_ASSET,
        name: { ja: "ステッカー · セビーチェ", es: "Sticker · Ceviche" },
        description: {
          ja: "ライムと赤玉ねぎ、唐辛子が彩る、ペルーを代表する一皿をイラストに。",
          es: "El plato más emblemático del Perú con limón verde, cebolla roja, ají y culantro fresco.",
        },
      },
      {
        id: "paper-bags",
        category: "bag",
        variant: "bag",
        bgColor: "#f3e3cc",
        assets: [{ src: "/assets/bolsas.webp", width: 1200, height: 800 }],
        name: { ja: "紙袋", es: "Bolsas de papel" },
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
      es: "Ver reverso del sticker",
    },
    viewFrontLabel: {
      ja: "表面デザインに戻る",
      es: "Volver al frente",
    },
  },
  special: {
    kicker: "06\u3000/\u3000SPECIAL",
    heading: {
      ja: "来場記念チケット",
      es: "Un recuerdo de tu visita",
    },
    description: {
      ja: "ご来場の記念に、全3種類のうち1枚をお一人様につきランダムでお渡しします。絵柄はお選びいただけません。非売品です。",
      es: "Cada visitante recibirá al azar uno de los tres tickets de recuerdo. No se puede elegir el diseño. Los tickets no están a la venta.",
    },
    tapPrompt: {
      ja: "チケットをタップして拡大",
      es: "Toca un ticket para ampliarlo",
    },
    tickets: [
      {
        id: "ticket-01",
        numberLabel: "No. 001",
        asset: { src: "/assets/ticket0.webp", width: 272, height: 563 },
        name: { ja: "レタブロ", es: "Retablo" },
      },
      {
        id: "ticket-02",
        numberLabel: "No. 002",
        asset: { src: "/assets/ticket1.webp", width: 272, height: 563 },
        name: { ja: "マリネラ", es: "Marinera" },
      },
      {
        id: "ticket-03",
        numberLabel: "No. 003",
        asset: { src: "/assets/ticket2.webp", width: 272, height: 563 },
        name: { ja: "リャマ", es: "Llama" },
      },
    ],
  },
  visit: {
    kicker: "07\u3000/\u3000EXHIBITION",
    heading: {
      ja: "開催情報",
      es: "Visita la exposición",
    },
    dateRange: "2027.3.5 — 3.7",
    hours: "10:00 – 16:00",
    admission: { ja: "入場無料", es: "Entrada libre" },
    school: { ja: "東京デザイン専門学校", es: "Tokyo Design Academy" },
    gallery: {
      ja: "1号館 1階\u3000ギャラリー アミ",
      es: "Galería AMI · Edificio 1, planta baja",
    },
    addressAndAccess: {
      ja: "東京都渋谷区千駄ヶ谷3-62-8\u3000／\u3000JR原宿駅 竹下口から徒歩3分",
      es: "3-62-8 Sendagaya, Shibuya, Tokio. A 3 min a pie de JR Harajuku, salida Takeshita.",
    },
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=東京都渋谷区千駄ヶ谷3-62-8+東京デザイン専門学校",
    mapsCta: { ja: "Google マップで見る", es: "Ver en Google Maps" },
  },
  footer: {
    copyright: "© 2027 PULSO · Alessandra Kohatsu ",
    topAria: "Top",
  },
  dialog: {
    closeAria: "Cerrar / 閉じる",
    prevAria: "Anterior / 前へ",
    nextAria: "Siguiente / 次へ",
  },
} satisfies PulsoSiteContent;
