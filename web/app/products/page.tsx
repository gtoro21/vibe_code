'use client';
import { useEffect, useState, useMemo } from 'react';
import ProductCard from '@/components/ProductCard';
import { fetchProducts, getTopCheapestAvailable, Product } from '@/lib/api';

export default function ProductsPage() {
  const [items, setItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const resp = await fetchProducts({ limit: 12 });
        setItems(resp.data);
      } catch (e: any) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const cheapest = useMemo(() => getTopCheapestAvailable(items, 3), [items]);

  if (loading) return <p>Cargando...</p>;
  if (error) return <p className="text-danger">{error}</p>;

  return (
    <div className="mb-5">
      <h2 className="mb-3">Top baratos disponibles</h2>
      <div className="row g-3 mb-4">
        {cheapest.map(p => (
          <div key={p.id} className="col-12 col-sm-6 col-lg-4 col-xl-3">
            <ProductCard product={p} />
          </div>
        ))}
      </div>

      <h2 className="mb-3">Todos los productos</h2>
      <div className="row g-3">
        {items.map(p => (
          <div key={p.id} className="col-12 col-sm-6 col-lg-4 col-xl-3">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </div>
  );
}
