import { getProductPrice } from "@/data/productPrices";
import type { GoodItem } from "@/types/pulso";

export function ProductPrice({ item }: { readonly item: GoodItem }) {
  const price = getProductPrice(item);
  return price ? <small className="product-price">{price}</small> : null;
}
