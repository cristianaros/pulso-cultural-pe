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
  readonly numberLabel: `No. 00${1 | 2 | 3}`;
  readonly asset: ImageAsset;
  readonly name: BilingualText;
}

export type ModalMode = "good" | "ticket";

export interface ModalState {
  readonly open: boolean;
  readonly mode: ModalMode;
  readonly category: GoodCategoryId;
  readonly featuredOnly: boolean;
  readonly index: number;
  readonly showBack: boolean;
}

export interface PulsoSiteContent {
  readonly meta: {
    readonly title: string;
    readonly description: string;
  };
  readonly header: {
    readonly logo: ImageAsset;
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
    readonly hours: string;
    readonly admission: BilingualText;
    readonly venue: BilingualText;
    readonly cta: BilingualText;
  };
  readonly about: {
    readonly flower: ImageAsset;
    readonly kicker: string;
    readonly heading: BilingualText;
    readonly lead: BilingualText;
    readonly body: BilingualText;
    readonly author: string;
  };
  readonly culture: {
    readonly kicker: string;
    readonly heading: BilingualText;
    readonly scenes: readonly CultureSceneItem[];
    readonly details: readonly CultureAccordionItem[];
  };
  readonly retablo: {
    readonly illustration: ImageAsset;
    readonly caption: string;
    readonly kicker: string;
    readonly heading: BilingualText;
    readonly paragraphs: readonly [BilingualText, BilingualText];
  };
  readonly goods: {
    readonly kicker: string;
    readonly heading: BilingualText;
    readonly categories: readonly GoodFilterCategory[];
    readonly items: readonly GoodItem[];
    readonly note: BilingualText;
    readonly modalReferenceNote: BilingualText;
    readonly viewBackLabel: BilingualText;
    readonly viewFrontLabel: BilingualText;
    readonly backAltSuffix: BilingualText;
    readonly expandAllLabel: BilingualText;
    readonly collapseAllLabel: BilingualText;
  };
  readonly special: {
    readonly kicker: string;
    readonly heading: BilingualText;
    readonly description: BilingualText;
    readonly tapPrompt: BilingualText;
    readonly tickets: readonly CommemorativeTicket[];
  };
  readonly visit: {
    readonly kicker: string;
    readonly heading: BilingualText;
    readonly dateRange: string;
    readonly hours: string;
    readonly admission: BilingualText;
    readonly school: BilingualText;
    readonly gallery: BilingualText;
    readonly addressAndAccess: BilingualText;
    readonly mapsUrl: string;
    readonly mapsCta: BilingualText;
  };
  readonly footer: {
    readonly copyright: string;
    readonly topAria: BilingualText;
  };
  readonly dialog: {
    readonly closeAria: BilingualText;
    readonly prevAria: BilingualText;
    readonly nextAria: BilingualText;
  };
}
