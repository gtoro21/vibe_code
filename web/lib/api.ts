export type Product = {
  id: string;
  name: string;
  price: number;
  isAvailable: boolean;
  category?: string;
  image: string;
};

const BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:3001';

export type ProductsResponse = {
  meta: { page: number; limit: number; total: number; totalPages: number };
  data: Product[];
};

export async function fetchProducts(params?: Record<string, any>): Promise<ProductsResponse> {
  const qs = new URLSearchParams(params || {}).toString();
  const res = await fetch(`${BASE}/api/products?${qs}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Error fetching products');
  return res.json();
}

export async function fetchProduct(id: string): Promise<Product> {
  const res = await fetch(`${BASE}/api/products/${id}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Product not found');
  return res.json();
}

export function getTopCheapestAvailable(products: Product[], top = 3): Product[] {
  if (!products) return [];
  return products.filter(p => p.isAvailable).sort((a, b) => a.price - b.price).slice(0, top);
}
