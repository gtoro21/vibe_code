import { Product } from '@/shared/types';
import Link from 'next/link';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="card h-100 shadow-sm border-0">
      <div className="ratio ratio-4x3">
        <div className="bg-light d-flex align-items-center justify-content-center">
          <span className="text-muted small">{product.image}</span>
        </div>
      </div>
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{product.name}</h5>
        <p className="text-muted mb-2">€ {product.price.toFixed(2)}</p>
        <span className={`badge ${product.isAvailable ? 'bg-success' : 'bg-secondary'} mb-3`}>
          {product.isAvailable ? 'En stock' : 'Sin stock'}
        </span>
        <Link href={`/products/${product.id}`} className="btn btn-outline-dark mt-auto">Ver detalle</Link>
      </div>
    </div>
  );
}
