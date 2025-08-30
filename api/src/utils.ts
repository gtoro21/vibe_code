import { Product } from './types';

export function getTopCheapestAvailable(products: Product[], top = 3): Product[] {
  return products.filter(p => p.isAvailable).sort((a, b) => a.price - b.price).slice(0, top);
}
