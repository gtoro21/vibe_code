import Link from 'next/link';

export default function Home() {
  return (
    <section className="d-flex flex-column justify-content-center align-items-center text-center" style={{minHeight: '70vh'}}>
      <h1 className="display-4 mb-3">Bienvenido a Mini-Market</h1>
      <p className="lead mb-4">Marketplace minimalista con Bootstrap y diseño cálido.</p>
      <Link href="/products" className="btn btn-brown btn-lg">Ver productos</Link>
    </section>
  );
}
