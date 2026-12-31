export type Locale = "ja" | "es";

export interface BilingualText {
  readonly ja: string;
  readonly es: string;
}

export interface ImageAsset {
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly unoptimized?: boolean;
}

export interface NavLinkItem {
  readonly number: `0${2 | 3 | 4 | 5 | 6 | 7}`;
  readonly href: `#${string}`;
  readonly label: BilingualText;
}

export interface CultureSceneItem {
  readonly id: string;
  readonly asset: ImageAsset;
  readonly alt: string;
  readonly title: BilingualText;
  readonly description: BilingualText;
}

export interface CultureAccordionItem {
  readonly id: string;
  readonly title: BilingualText;
  readonly description: BilingualText;
}

export type GoodVariant = "post" | "tote" | "pin" | "key" | "stick" | "bag";
export type GoodCategoryId = "all" | GoodVariant;

export interface GoodFilterCategory {
  readonly id: GoodCategoryId;
  readonly label: BilingualText;
}

export interface GoodItem {
  readonly id: string;
  readonly category: GoodVariant;
  readonly variant: GoodVariant;
  readonly bgColor: `#${string}`;
  readonly assets: readonly ImageAsset[];
  readonly backAsset?: ImageAsset;
  readonly featuredInAll?: boolean;
  readonly name: BilingualText;
  readonly description: BilingualText;
}

export interface CommemorativeTicket {
  readonly id: string;
  readonly numberLabel: `0${1 | 2 | 3} / 03`;
  readonly asset: ImageAsset;
  readonly name: BilingualText;
}

export type ModalMode = "good" | "ticket" | "retablo";

export interface ModalState {
  readonly open: boolean;
  readonly mode: ModalMode;
  readonly category: GoodCategoryId;
  readonly featuredOnly: boolean;
  readonly index: number;
  readonly showBack: boolean;
}

export interface RetabloPhoto {
  readonly id: string;
  readonly asset: ImageAsset;
  readonly alt: BilingualText;
}

export interface PulsoSiteContent {
  readonly meta: {
    readonly title: string;
    readonly description: string;
  };
  readonly header: {
    readonly logo: ImageAsset;
    readonly logoAria: BilingualText;
    readonly nav: readonly NavLinkItem[];
    readonly langToggleAria: BilingualText;
    readonly menuOpenAria: BilingualText;
    readonly menuCloseAria: BilingualText;
  };
  readonly hero: {
    readonly land: ImageAsset;
    readonly woman: ImageAsset;
    readonly bird: ImageAsset;
    readonly logo: ImageAsset;
    readonly slogan: BilingualText;
    readonly event: BilingualText;
    readonly dateStart: string;
    readonly dayStart: BilingualText;
    readonly dateEnd: string;
    readonly dayEnd: BilingualText;
    readonly dateTextEs: string;
    readonly hours: string;
    readonly admission: BilingualText;
    readonly venue: BilingualText;
    readonly cta: BilingualText;
  };
  readonly about: {
    readonly flower: ImageAsset;
    readonly kickerPrefix: string;
    readonly kickerLabel: BilingualText;
    readonly heading: BilingualText;
    readonly paragraphs: readonly [
      BilingualText,
      BilingualText,
      BilingualText,
      BilingualText,
    ];
  };
  readonly culture: {
    readonly kickerPrefix: string;
    readonly kickerLabel: BilingualText;
    readonly heading: BilingualText;
    readonly intro: BilingualText;
    readonly scenes: readonly CultureSceneItem[];
    readonly exploreRetabloCta: BilingualText;
    readonly details: readonly CultureAccordionItem[];
  };
  readonly retablo: {
    readonly photos: readonly RetabloPhoto[];
    readonly caption: string;
    readonly kickerPrefix: string;
    readonly kickerLabel: BilingualText;
    readonly heading: BilingualText;
    readonly paragraphs: readonly [BilingualText, BilingualText, BilingualText];
    readonly openDoorsLabel: BilingualText;
    readonly closeDoorsLabel: BilingualText;
    readonly zoomLabel: BilingualText;
    readonly prevPhotoAria: BilingualText;
    readonly nextPhotoAria: BilingualText;
  };
  readonly goods: {
    readonly kickerPrefix: string;
    readonly kickerLabel: BilingualText;
    readonly heading: BilingualText;
    readonly categories: readonly GoodFilterCategory[];
    readonly items: readonly GoodItem[];
    readonly note: BilingualText;
    readonly modalReferenceNote: BilingualText;
    readonly viewBackLabel: BilingualText;
    readonly viewFrontLabel: BilingualText;
    readonly backAltSuffix: BilingualText;
  };
  readonly special: {
    readonly kickerPrefix: string;
    readonly kickerLabel: BilingualText;
    readonly heading: BilingualText;
    readonly description: BilingualText;
    readonly desktopHint: BilingualText;
    readonly mobileHint: BilingualText;
    readonly sideFront: BilingualText;
    readonly sideBack: BilingualText;
    readonly backKicker: string;
    readonly backBody: BilingualText;
    readonly backThanks: BilingualText;
    readonly prevAria: BilingualText;
    readonly nextAria: BilingualText;
    readonly tickets: readonly CommemorativeTicket[];
  };
  readonly visit: {
    readonly kickerPrefix: string;
    readonly kickerLabel: BilingualText;
    readonly heading: BilingualText;
    readonly dateRange: BilingualText;
    readonly hours: string;
    readonly admission: BilingualText;
    readonly school: BilingualText;
    readonly gallery: BilingualText;
    readonly address: BilingualText;
    readonly access: BilingualText;
    readonly mapsUrl: string;
    readonly mapsCta: BilingualText;
  };
  readonly footer: {
    readonly copyright: string;
  };
  readonly dialog: {
    readonly closeAria: BilingualText;
    readonly prevImageAria: BilingualText;
    readonly nextImageAria: BilingualText;
    readonly prevCategoryLabel: BilingualText;
    readonly nextCategoryLabel: BilingualText;
    readonly prevCategoryAria: BilingualText;
    readonly nextCategoryAria: BilingualText;
  };
}
