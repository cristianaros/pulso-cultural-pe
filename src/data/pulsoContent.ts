import type { LocalizedText } from "@/context/LanguageContext";

/**
 * ============================================================================
 * ★ ARCHIVO CENTRAL DE CONTENIDO EDITABLE — PULSO (ペルー文化展) ★
 * ============================================================================
 * Aquí puedes editar TODOS los textos en Japonés (ja) y Español (es), así como
 * las rutas de tus imágenes finales dentro de la carpeta `public/images/...`.
 *
 * Para reemplazar cualquier imagen provisional por tu archivo final:
 * 1. Guarda tu imagen (JPG, PNG, WebP o SVG) dentro de `public/images/...`
 * 2. Si mantienes el mismo nombre de archivo, se actualizará automáticamente.
 * 3. Si usas un nombre nuevo o agregas más productos, edita la lista abajo.
 * ============================================================================
 */

export interface NavItem {
  id: string;
  num: string;
  label: LocalizedText;
}

export interface CultureItem {
  id: string;
  regionTag: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  detail: LocalizedText;
  image: string;
}

export interface RetabloPhoto {
  id: string;
  title: LocalizedText;
  caption: LocalizedText;
  image: string;
}

export type GoodsCategoryId = "all" | "prints" | "stationery" | "textiles" | "accessories";

export interface GoodsCategory {
  id: GoodsCategoryId;
  label: LocalizedText;
}

export interface GoodItem {
  id: string;
  category: Exclude<GoodsCategoryId, "all">;
  categoryBadge: LocalizedText;
  title: LocalizedText;
  spec: LocalizedText;
  description: LocalizedText;
  image: string;
}

export interface CommemorativeTicket {
  id: string;
  numberLabel: string;
  themeTag: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  symbolism: LocalizedText;
  image: string;
}

export const pulsoContent = {
  /* ------------------------------------------------------------------------
     METADATOS Y NAVEGACIÓN (7 Secciones)
     ------------------------------------------------------------------------ */
  brand: {
    name: "PULSO",
    logoPath: "/images/brand/logo-pulso.svg",
    exhibitionSubtitle: {
      ja: "ペルー文化展",
      es: "Exhibición Cultural del Perú",
    },
    tagline: {
      ja: "ペルーの彩り、心に響く。",
      es: "Los colores del Perú resuenan en el corazón.",
    },
  },

  nav: [
    { id: "home", num: "01", label: { ja: "HOME", es: "HOME" } },
    { id: "about", num: "02", label: { ja: "ABOUT", es: "ABOUT" } },
    { id: "culture", num: "03", label: { ja: "CULTURE", es: "CULTURE" } },
    { id: "retablo", num: "04", label: { ja: "RETABLO", es: "RETABLO" } },
    { id: "goods", num: "05", label: { ja: "GOODS", es: "GOODS" } },
    { id: "special", num: "06", label: { ja: "SPECIAL", es: "SPECIAL" } },
    { id: "exhibition", num: "07", label: { ja: "EXHIBITION", es: "EXHIBITION" } },
  ] as NavItem[],

  ui: {
    menuOpen: { ja: "メニュー", es: "Menú" },
    menuClose: { ja: "閉じる", es: "Cerrar" },
    tapToZoom: { ja: "タップして拡大", es: "Toca para ampliar" },
    closeLightbox: { ja: "閉じる", es: "Cerrar vista" },
    prevImage: { ja: "前へ", es: "Anterior" },
    nextImage: { ja: "次へ", es: "Siguiente" },
    backToTop: { ja: "ページの先頭へ戻る", es: "Volver arriba" },
  },

  /* ------------------------------------------------------------------------
     01. HOME — Portada, Ilustración Principal y Resumen Rápido
     ------------------------------------------------------------------------ */
  home: {
    heroIllustration: "/images/hero/hero-main.jpg",
    heroIllustrationAlt: {
      ja: "PULSO メインビジュアル：マリネラの踊り手、アヤクーチョのレタブロ、ハチドリとアンデスの山々",
      es: "Ilustración principal de PULSO: bailarina de marinera, retablo ayacuchano, colibrí y montañas de los Andes",
    },
    highlightsLine: {
      ja: "文化展示 ｜ レタブロ実物展示 ｜ オリジナルグッズ紹介",
      es: "Exhibición cultural ｜ Pieza física de Retablo ｜ Galería de productos originales",
    },
    datesShort: {
      ja: "2027.3.5 (金) – 3.7 (日)",
      es: "5 – 7 MAR 2027 (Vie–Dom)",
    },
    hoursShort: "10:00 – 16:00",
    admissionBadge: {
      ja: "入場無料",
      es: "Entrada gratuita",
    },
    venueShort: {
      ja: "東京デザイン専門学校 ギャラリー AMI",
      es: "Tokyo Design Academy · Galería AMI (Harajuku)",
    },
    ctaAccess: {
      ja: "開催情報・アクセス",
      es: "Ver ubicación y horarios",
    },
  },

  /* ------------------------------------------------------------------------
     02. ABOUT — Explicación del Proyecto y su Concepto (Textos de Lámina 4)
     ------------------------------------------------------------------------ */
  about: {
    pill: { ja: "ABOUT PROJECT", es: "SOBRE EL PROYECTO" },
    title: {
      ja: "デザインの鼓動で届ける、ペルーのぬくもり。",
      es: "El latido cultural del Perú a través del diseño gráfico.",
    },
    lead: {
      ja: "遠い南米の国ペルーが持つ鮮やかな色彩、手仕事の伝統、そして人々のあたたかさを、東京のギャラリー空間とデジタル体験でつなぎます。",
      es: "Un puente visual entre Perú y Japón que celebra la calidez de nuestra gente, las tradiciones artesanales y su vibrante universo cromático.",
    },
    whatIsPulso: {
      badge: { ja: "PULSO とは？", es: "¿Qué es PULSO?" },
      heading: {
        ja: "「PULSO ＝ 鼓動」に込めた想い",
        es: "«PULSO»: ritmo, vida y herencia compartida",
      },
      body: {
        ja: "ペルーの文化や人々のあたたかさを、デザインを通して日本に届ける卒業制作の文化プロジェクトです。「PULSO＝鼓動」の名のとおり、時代を超えて息づくペルー文化のいきいきとした魅力を表現します。",
        es: "PULSO es un proyecto cultural de graduación creado para transmitir en Japón la esencia del Perú y el cariño de su gente mediante el diseño gráfico. Como su nombre indica, busca hacer sentir el latido vivo de nuestras raíces.",
      },
    },
    concept: {
      badge: { ja: "コンセプト", es: "Concepto" },
      heading: {
        ja: "伝統を、もっと身近に。",
        es: "La tradición, más cerca de ti.",
      },
      body: {
        ja: "ペルーの伝統工芸や色彩豊かな文化を現代のグラフィックデザインに取り入れ、手に取る・飾る・使うことで、ペルーの文化を日常のなかで身近に感じられる体験をつくります。",
        es: "Reinterpretamos la artesanía tradicional y la riqueza visual peruana desde el diseño contemporáneo, creando piezas cotidianas para tocar, contemplar y disfrutar, acercando nuestra cultura al día a día.",
      },
    },
    pillars: [
      {
        num: "01",
        title: { ja: "人々のあたたかさ", es: "Calidez humana" },
        text: {
          ja: "家族やコミュニティを大切にし、訪れる人を笑顔で迎えるペルーの陽気であたたかい精神。",
          es: "La hospitalidad, alegría y espíritu comunitario que caracterizan a las familias y fiestas del Perú.",
        },
      },
      {
        num: "02",
        title: { ja: "受け継がれる手仕事", es: "Tradición artesanal" },
        text: {
          ja: "レタブロやアンデス織物など、職人の手から手へと紡がれてきた物語と造形美。",
          es: "El legado vivo de maestros retablistas y tejedores que narran historias con sus propias manos.",
        },
      },
      {
        num: "03",
        title: { ja: "豊かな色彩とリズム", es: "Riqueza visual" },
        text: {
          ja: "太陽の黄金色、アンデスの夜空の藍色、花々の深紅が織りなす力強いコントラスト。",
          es: "El contraste vibrante entre el carmesí festivo, el oro del sol y el índigo profundo del cielo andino.",
        },
      },
    ],
  },

  /* ------------------------------------------------------------------------
     03. CULTURE — Elementos Culturales Peruanos Ilustrados
     ------------------------------------------------------------------------ */
  culture: {
    pill: { ja: "PERUVIAN CULTURE", es: "CULTURA PERUANA" },
    title: {
      ja: "デザインを彩るペルーの文化モチーフ",
      es: "Elementos culturales que inspiran PULSO",
    },
    lead: {
      ja: "海岸からアンデス高地まで、多様な風土が育んだ象徴的なモチーフをイラストとともに紹介します。画像をタップすると拡大してご覧いただけます。",
      es: "Desde la costa hasta las cumbres andinas, descubre los símbolos tradicionales ilustrados para esta exhibición. Toca cualquier tarjeta para ampliarla.",
    },
    items: [
      {
        id: "marinera",
        regionTag: { ja: "海岸地域・伝統舞踊", es: "Costa · Danza tradicional" },
        title: { ja: "マリネラ（Marinera）", es: "La Marinera" },
        summary: {
          ja: "白いハンカチを掲げ、大きく広がる赤いスカートを翻して踊るペルーを代表する優雅な伝統舞踊。",
          es: "Danza emblemática del Perú donde el pañuelo blanco al viento y el vuelo de la falda expresan elegancia, coquetería y orgullo cultural.",
        },
        detail: {
          ja: "ギターとカホンの軽快なリズムに合わせ、白いハンカチ（パニュエロ）で想いを交わすペルーの国民的ダンス。PULSOのメインビジュアルでも躍動感の象徴として描いています。",
          es: "Acompañada por guitarra y cajón peruano, la marinera une raíces hispanas, indígenas y afroperuanas en un diálogo rítmico lleno de gracia y vitalidad.",
        },
        image: "/images/culture/marinera.jpg",
      },
      {
        id: "cantuta-textiles",
        regionTag: { ja: "アンデス・織物と聖なる花", es: "Andes · Textil y flor nacional" },
        title: { ja: "アンデス織物とカントゥータの花", es: "Textiles Andinos y Flor de la Cantuta" },
        summary: {
          ja: "幾何学文様に自然への祈りを込めた伝統織物「リクリャ」と、インカの聖なる花として愛されるカントゥータ。",
          es: "La geometría simbólica de la lliclla tejida a mano junto a la cantuta, flor sagrada de los Andes y emblema nacional de fraternidad.",
        },
        detail: {
          ja: "階段状のモチーフ（チャカナ）は大地・人間界・天上のつながりを表します。鮮やかな紅色のカントゥータはアンデスの谷を彩るペルーの国花です。",
          es: "Las grecas escalonadas representan la cosmovisión andina y el vínculo con la tierra, mientras que las flores tubulares de cantuta tiñen de carmesí y fucsia los valles altos.",
        },
        image: "/images/culture/cantuta-textiles.jpg",
      },
      {
        id: "llama",
        regionTag: { ja: "高地・暮らしのパートナー", es: "Sierra · Compañera de los Andes" },
        title: { ja: "リャマと祝祭の飾り（Llama）", es: "La Llama y sus Atavíos Festivos" },
        summary: {
          ja: "色とりどりの毛糸のポンポンや織り布で飾られた、アンデスの人々の暮らしに欠かせない穏やかな存在。",
          es: "Símbolo entrañable del mundo andino, ataviada en días de fiesta con coloridos pompones de lana teñida y mantas tejidas.",
        },
        detail: {
          ja: "古くから荷運びや羊毛の恵みをもたらしてきたリャマ。お祭りの日には感謝と繁栄を願って鮮やかな装飾が施されます。",
          es: "Compañera ancestral de las comunidades altoandinas; sus borlas multicolores celebran la abundancia, el cariño por la naturaleza y el arte textil.",
        },
        image: "/images/culture/llama-textiles.jpg",
      },
      {
        id: "colibri",
        regionTag: { ja: "自然・幸運の使い", es: "Naturaleza · Mensajero de vida" },
        title: { ja: "ハチドリ（Colibrí / Q'enti）", es: "El Colibrí Andino (Q'enti)" },
        summary: {
          ja: "ケチュア語で「ケンティ」と呼ばれ、山々と谷を結ぶ喜び・生命力・良き知らせの象徴として親しまれる鳥。",
          es: "Llamado Q'enti en quechua, es venerado desde tiempos prehispánicos como mensajero de alegría, energía vital y unión entre mundos.",
        },
        detail: {
          ja: "ナスカの地上絵にも描かれたハチドリは、花から花へと命をつなぐ存在。PULSOでは文化と心をつなぐメッセンジャーとして登場します。",
          es: "Inmortalizado desde las líneas de Nasca hasta los bordados actuales, en PULSO vuela entre secciones como hilo conductor entre Perú y Japón.",
        },
        image: "/images/culture/colibri.jpg",
      },
      {
        id: "andes-landscape",
        regionTag: { ja: "風景・歴史と信仰", es: "Paisaje · Historia y arquitectura" },
        title: { ja: "アンデスの山並みと村の風景", es: "Paisajes y Pueblos de los Andes" },
        summary: {
          ja: "段々畑（アンデネス）の緑、白い壁の小さな教会、そして太陽に照らされる雄大なアンデス山脈の風景。",
          es: "Andenes agrícolas verdes, pequeñas iglesias de muros blancos y majestuosas montañas iluminadas por el sol de las alturas.",
        },
        detail: {
          ja: "先住民の知恵が息づく石積みの段々畑と、植民地時代の建築が溶け合うペルー独自の美しい原風景を表現しています。",
          es: "El encuentro entre la ingeniería ancestral de los andenes y la arquitectura tradicional de los pueblos serranos conforma una identidad visual única.",
        },
        image: "/images/culture/andes-santuarios.jpg",
      },
    ] as CultureItem[],
  },

  /* ------------------------------------------------------------------------
     04. RETABLO — Pieza Física Elaborada para la Exhibición (Láminas 2 y 4)
     ------------------------------------------------------------------------ */
  retablo: {
    pill: { ja: "PHYSICAL ARTWORK", es: "PIEZA FÍSICA CENTRAL" },
    title: {
      ja: "手仕事でつくる、現代のレタブロ",
      es: "El Retablo Ayacuchano: una historia en tres dimensiones",
    },
    whatIsBadge: { ja: "レタブロとは？", es: "¿Qué es el Retablo?" },
    explanation: {
      ja: "ペルー・アヤクーチョ地方で生まれた木製の両開き箱型の伝統工芸品です。花模様が描かれた扉を開くと、その中に人々の暮らしやお祭り、信仰の物語が小さな人形たちによって立体的に表現されています。",
      es: "Es una emblemática pieza artesanal de madera con puertas dobles originaria de Ayacucho, Perú. Al abrir sus hojas decoradas con flores andinas, cobra vida un escenario tridimensional poblado de figuras modeladas y pintadas a mano que narran fiestas, fe y escenas cotidianas.",
    },
    myPieceTitle: {
      ja: "卒業制作の立体作品について",
      es: "Sobre la pieza física en elaboración",
    },
    myPieceBody: {
      ja: "本展示の中心として、木箱の設計・塗装から内部の小さなモチーフの造形・絵付けまで手作業で制作したオリジナル・レタブロを会場に展示します。扉を開いた瞬間に広がるペルーの夜のあたたかな輝きを、ぜひ写真と会場の実物でご覧ください。",
      es: "Como corazón físico de la exhibición en Galería AMI, estoy elaborando artesanalmente un retablo propio: desde la carpintería y las flores pintadas a pincel en sus puertas hasta el modelado de cada pequeña figura interior bajo una estrella dorada.",
    },
    photos: [
      {
        id: "retablo-full",
        title: { ja: "完成イメージ・正面全体", es: "Vista frontal con puertas abiertas" },
        caption: {
          ja: "赤い木箱と花模様の両開き扉の中に、アンデスの夜空と家族・リャマの情景が広がります。",
          es: "Caja de madera carmesí con puertas florales abiertas revelando la escena andina bajo el cielo nocturno índigo.",
        },
        image: "/images/retablo/retablo-main.jpg",
      },
      {
        id: "retablo-close",
        title: { ja: "内部ディテール・立体造形", es: "Detalle interior de las figuras" },
        caption: {
          ja: "伝統衣装の織物模様や黄金の星など、一つひとつ手塗りで仕上げた細部の表情。",
          es: "Acercamiento a las texturas pintadas a mano en los ponchos, la llama con borlas y la estrella tallada.",
        },
        image: "/images/retablo/retablo-detail.jpg",
      },
      {
        id: "retablo-making",
        title: { ja: "制作プロセス・絵付け風景", es: "Proceso de pintura y modelado" },
        caption: {
          ja: "木製パネルへのアヤクーチョ伝統花文様の絵付けと、小さなパーツの制作工程。",
          es: "Mesa de trabajo durante el trazado a pincel de los motivos florales ayacuchanos y el modelado de piezas.",
        },
        image: "/images/retablo/retablo-process.jpg",
      },
    ] as RetabloPhoto[],
  },

  /* ------------------------------------------------------------------------
     05. GOODS — Galería de Productos Originales por Categorías
     ------------------------------------------------------------------------ */
  goods: {
    pill: { ja: "ORIGINAL GOODS", es: "GALERÍA DE PRODUCTOS" },
    title: {
      ja: "日常でペルーを感じるオリジナルグッズ",
      es: "Objetos diseñados para llevar el Perú al día a día",
    },
    lead: {
      ja: "展示会場に並ぶプロダクトのデザインギャラリーです（オンライン販売は行っておりません）。カテゴリーで絞り込み、写真をタップして詳細をご覧いただけます。",
      es: "Catálogo visual de las piezas gráficas diseñadas para la exhibición física (página de muestra cultural, sin venta online). Filtra por categoría y toca cualquier fotografía para ampliarla.",
    },
    categories: [
      { id: "all", label: { ja: "すべて", es: "Todos" } },
      { id: "prints", label: { ja: "ポスター・紙もの", es: "Pósteres e Impresos" } },
      { id: "stationery", label: { ja: "ステーショナリー", es: "Papelería" } },
      { id: "textiles", label: { ja: "布小物・バッグ", es: "Textiles y Bolsos" } },
      { id: "accessories", label: { ja: "ステッカー・雑貨", es: "Stickers y Pines" } },
    ] as GoodsCategory[],
    items: [
      {
        id: "posters-series",
        category: "prints",
        categoryBadge: { ja: "ポスター・紙もの", es: "Pósteres e Impresos" },
        title: {
          ja: "PULSO エキシビション・アートポスター（全2種）",
          es: "Serie de Pósteres Oficiales PULSO (2 ediciones)",
        },
        spec: { ja: "B2 / A3 サイズ・上質クリーム紙", es: "Formato B2 / A3 · Papel artístico texturizado" },
        description: {
          ja: "「マリネラの昼（クリーム）」と「レタブロの夜（インディゴ）」の対になる2種類のメインビジュアルポスター。",
          es: "Díptico de carteles principales que contrastan la luminosidad diurna de la Marinera en crema con la magia nocturna del Retablo en índigo.",
        },
        image: "/images/goods/posters-collection.jpg",
      },
      {
        id: "stationery-collection",
        category: "stationery",
        categoryBadge: { ja: "ステーショナリー", es: "Papelería" },
        title: {
          ja: "イラストノート＆ポストカードセット",
          es: "Cuaderno Ilustrado y Colección de Postales",
        },
        spec: { ja: "ハードカバーB6ノート・ポストカード4種・しおり", es: "Cuaderno B6 + set de 4 postales y separadores" },
        description: {
          ja: "アンデスの風景や花文様をあしらったノートと、大切な人にメッセージを贈れるポストカードシリーズ。",
          es: "Papelería cotidiana decorada con cenefas escalonadas, colibríes y retratos andinos para escribir o coleccionar.",
        },
        image: "/images/goods/stationery-set.jpg",
      },
      {
        id: "canvas-tote",
        category: "textiles",
        categoryBadge: { ja: "布小物・バッグ", es: "Textiles y Bolsos" },
        title: {
          ja: "ハチドリと花文様のキャンバストートバッグ",
          es: "Tote Bag de Algodón «Colibrí y Flores de Retablo»",
        },
        spec: { ja: "厚手コットンキャンバス（生成り）・A4収納可", es: "Lona 100 % algodón natural crudo · Capacidad A4" },
        description: {
          ja: "生成りの厚手キャンバス地に、PULSOの象徴であるハチドリとレタブロの花扉モチーフを鮮やかにプリント。",
          es: "Bolso resistente en algodón color crema con serigrafía vibrante inspirada en las puertas florales ayacuchanas.",
        },
        image: "/images/goods/tote-bag.jpg",
      },
      {
        id: "pouches-bandana",
        category: "textiles",
        categoryBadge: { ja: "布小物・バッグ", es: "Textiles y Bolsos" },
        title: {
          ja: "アンデス幾何学ポーチ＆大判ハンカチ",
          es: "Estuches Textiles y Pañuelo con Grecas Andinas",
        },
        spec: { ja: "フラットポーチ・シェルポーチ・綿100%バンダナ", es: "2 estuches con cierre + pañuelo de algodón estampado" },
        description: {
          ja: "伝統織物の階段文様と草花を組み合わせたオリジナルパターンを、毎日持ち歩けるポーチとハンカチに展開。",
          es: "Patrones originales de inspiración textil peruana aplicados sobre accesorios suaves y prácticos para uso diario.",
        },
        image: "/images/goods/textile-pouches.jpg",
      },
      {
        id: "stickers-pins",
        category: "accessories",
        categoryBadge: { ja: "ステッカー・雑貨", es: "Stickers y Pines" },
        title: {
          ja: "ダイカットステッカー＆エナメルピンバッジ",
          es: "Packs de Stickers Troquelados y Pines Esmaltados",
        },
        spec: { ja: "耐水ビニールステッカー・金メッキ七宝風ピンズ", es: "Vinilo resistente al agua · Pines metálicos con baño dorado" },
        description: {
          ja: "マリネラ、リャマ、ハチドリ、レタブロ、カントゥータをモチーフにした、スマホやバッグに飾れる小さなアートピース。",
          es: "Pequeñas piezas coleccionables con acabado brillante para personalizar libretas, celulares, mochilas o chaquetas.",
        },
        image: "/images/goods/stickers-pins.jpg",
      },
    ] as GoodItem[],
  },

  /* ------------------------------------------------------------------------
     06. SPECIAL — Los Tres Tickets Conmemorativos de la Exhibición
     ------------------------------------------------------------------------ */
  special: {
    pill: { ja: "SPECIAL EDITION", es: "EDICIÓN ESPECIAL" },
    title: {
      ja: "来場記念・3種のコレクタブルチケット",
      es: "Tres Tickets Conmemorativos de la Exhibición",
    },
    lead: {
      ja: "ペルーの3つの表情をテーマにデザインした特別記念チケットです。旅の記憶を持ち帰るように、展示の余韻を手元に残せるコレクションとして制作しました。",
      es: "Tres boletos ilustrados de colección diseñados especialmente para los visitantes de PULSO. Cada ticket celebra una faceta distinta del paisaje y el alma cultural del Perú.",
    },
    tickets: [
      {
        id: "ticket-01",
        numberLabel: "TICKET No. 01",
        themeTag: { ja: "COSTA ｜ 太陽と海風のリズム", es: "COSTA ｜ Ritmo de sol y brisa marina" },
        title: {
          ja: "「風と舞うマリネラ」",
          es: "«Marinera al Viento»",
        },
        description: {
          ja: "太平洋の青い波と黄金の太陽を背景に、白いハンカチを掲げて情熱的に舞うマリネラを描いた一枚。",
          es: "Dedicado a la costa peruana: el vuelo carmesí de la falda dialoga con las olas azul cobalto y el sol radiante.",
        },
        symbolism: {
          ja: "象徴：歓び・リズム・海辺の祝祭",
          es: "Simbolismo: Alegría · Ritmo · Fiesta costeña",
        },
        image: "/images/tickets/ticket-01-costa.jpg",
      },
      {
        id: "ticket-02",
        numberLabel: "TICKET No. 02",
        themeTag: { ja: "SIERRA ｜ 星夜と手仕事の祈り", es: "SIERRA ｜ Noche estrellada y arte popular" },
        title: {
          ja: "「星夜のレタブロとリャマ」",
          es: "«Retablo de Noche Estrellada»",
        },
        description: {
          ja: "深い藍色のアンデスの夜空の下、花扉を開いたレタブロのあたたかな灯りと祝祭のリャマを描いた一枚。",
          es: "Inspirado en las noches de Ayacucho: puertas florales abiertas que resguardan la calidez familiar bajo una estrella dorada.",
        },
        symbolism: {
          ja: "象徴：家族の絆・手仕事・あたたかな灯り",
          es: "Simbolismo: Unión · Artesanía · Luz acogedora",
        },
        image: "/images/tickets/ticket-02-sierra.jpg",
      },
      {
        id: "ticket-03",
        numberLabel: "TICKET No. 03",
        themeTag: { ja: "ANDES ｜ 大自然と生命の鼓動", es: "ANDES ｜ Naturaleza y latido ancestral" },
        title: {
          ja: "「アンデスを翔けるハチドリ」",
          es: "«Vuelo del Colibrí Andino»",
        },
        description: {
          ja: "色鮮やかな山脈と緑の段々畑、咲き誇るカントゥータの花の上を自由に飛ぶハチドリを描いた一枚。",
          es: "Un homenaje a los valles interandinos donde florece la cantuta y el colibrí une las montañas con los pueblos.",
        },
        symbolism: {
          ja: "象徴：調和・希望・文化の架け橋",
          es: "Simbolismo: Armonía · Esperanza · Puente cultural",
        },
        image: "/images/tickets/ticket-03-andes.jpg",
      },
    ] as CommemorativeTicket[],
  },

  /* ------------------------------------------------------------------------
     07. EXHIBITION — Fechas, Horarios, Ubicación y Acceso (Galería AMI)
     ------------------------------------------------------------------------ */
  exhibition: {
    pill: { ja: "EXHIBITION INFO", es: "INFORMACIÓN Y ACCESO" },
    title: {
      ja: "開催概要・ギャラリーアクセス",
      es: "Visita la Exhibición PULSO en Tokio",
    },
    lead: {
      ja: "入場無料・予約不要でどなたでもご来場いただけます。原宿・千駄ヶ谷エリアのお散歩がてら、ぜひお気軽にお立ち寄りください。",
      es: "Entrada libre y gratuita sin necesidad de reserva previa. ¡Te esperamos en el corazón de Harajuku / Sendagaya para compartir los colores del Perú!",
    },
    labels: {
      event: { ja: "展示名", es: "Exhibición" },
      dates: { ja: "会期", es: "Fechas" },
      hours: { ja: "開場時間", es: "Horario" },
      admission: { ja: "入場料", es: "Entrada" },
      venue: { ja: "会場", es: "Ubicación" },
      access: { ja: "アクセス", es: "Cómo llegar" },
    },
    eventName: {
      ja: "PULSO（プルソ）— ペルー文化展",
      es: "PULSO — Exhibición Cultural y Diseño Gráfico del Perú",
    },
    datesFull: {
      ja: "2027年3月5日（金）– 3月7日（日）［3日間］",
      es: "Viernes 5 al domingo 7 de marzo de 2027 (3 días)",
    },
    hoursFull: {
      ja: "10:00 – 16:00",
      es: "10:00 – 16:00 h",
    },
    admissionFull: {
      ja: "入場無料（どなたでもご入場いただけます）",
      es: "Entrada gratuita (abierta a todo público)",
    },
    venueName: {
      // Nota: también puedes cambiarlo a "東京デザインアカデミー ギャラリー AMI" si lo prefieres
      ja: "東京デザイン専門学校 1号館1階 ギャラリー AMI",
      es: "Tokyo Design Academy (東京デザイン専門学校) · Galería AMI (Edificio 1, Piso 1)",
    },
    address: {
      ja: "〒151-0051 東京都渋谷区千駄ヶ谷 3-62-8",
      es: "3-62-8 Sendagaya, Shibuya-ku, Tokio 151-0051, Japón",
    },
    accessList: [
      {
        ja: "JR山手線「原宿駅」竹下口より徒歩3分",
        es: "A 3 min a pie desde la estación JR Harajuku (Salida Takeshita)",
      },
      {
        ja: "東京メトロ千代田線・副都心線「明治神宮前〈原宿〉駅」2番出口より徒歩5分",
        es: "A 5 min a pie desde la estación Meiji-jingumae <Harajuku> (Salida 2)",
      },
    ],
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=%E6%9D%B1%E4%BA%AC%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3%E5%B0%82%E9%96%80%E5%AD%A6%E6%A0%A1+%E3%82%AE%E3%83%A3%E3%83%A9%E3%83%AA%E3%83%BCAMI",
    googleMapsEmbedUrl:
      "https://maps.google.com/maps?q=%E6%9D%B1%E4%BA%AC%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3%E5%B0%82%E9%96%80%E5%AD%A6%E6%A0%A1&t=&z=16&ie=UTF8&iwloc=&output=embed",
    openMapsCta: {
      ja: "Googleマップでルートを開く",
      es: "Abrir ruta en Google Maps",
    },
  },

  /* ------------------------------------------------------------------------
     FOOTER — Créditos del Proyecto de Graduación
     ------------------------------------------------------------------------ */
  footer: {
    graduationNote: {
      ja: "卒業制作プロジェクト ｜ ペルーの文化・伝統・人々のあたたかさをデザインで届ける",
      es: "Proyecto de Graduación ｜ Transmitiendo la cultura, tradiciones y calidez del Perú a través del diseño gráfico",
    },
    copyright: "© 2027 PULSO Project. All rights reserved.",
  },
};
