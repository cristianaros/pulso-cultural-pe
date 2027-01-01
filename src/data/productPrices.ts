import type { GoodItem, GoodVariant } from "../types/pulso";

// Escribe el importe con su moneda entre comillas. Un valor vacío oculta el precio.
export const categoryPrices: Record<GoodVariant, string> = {
  post: "",  // Postales
  tote: "",  // Bolsas de tela
  pin: "",   // Pines
  key: "",   // Llaveros acrílicos
  stick: "", // Stickers
  bag: "",   // Bolsas de papel
};

// Para cambiar solo un diseño, usa su id de pulsoContent.ts.
export const designPrices: Partial<Record<string, string>> = {
  // "paper-bag-1": "¥500",
};

export function getProductPrice(item: GoodItem) {
  return designPrices[item.id] ?? item.price ?? categoryPrices[item.category];
}
