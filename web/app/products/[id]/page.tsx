'use client';
import { useEffect, useState } from 'react';
import { fetchProduct, Product } from '@/lib/api';

export default function ProductDetail({ params }: { params: { id: string }}) {
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => { fetchProduct(params.id).then(setProduct).catch(console.error); }, [params.id]);

  if (!product) return <p>Cargando...</p>;

  return (
    <div className="row g-4">
      <div className="col-12 col-lg-6">
        <div className="bg-light rounded p-3 d-flex justify-content-center align-items-center" style={{height: '400px'}}>
          <span className="text-muted">{product.image}</span>
        </div>
      </div>
      <div className="col-12 col-lg-6">
        <h1 className="mb-3">{product.name}</h1>
        <p className="h4 mb-2">€ {product.price.toFixed(2)}</p>
        <span className={`badge ${product.isAvailable ? 'bg-success' : 'bg-secondary'} mb-3`}>
          {product.isAvailable ? 'En stock' : 'Sin stock'}
        </span>
        <div><button className="btn btn-brown">Agregar a favoritos</button></div>
      </div>
    </div>
  );
}
