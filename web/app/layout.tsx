import 'bootstrap/dist/css/bootstrap.min.css';
import './globals.css';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata = { title: 'Mini-Market', description: 'Marketplace demo con Next.js' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm mb-4">
          <div className="container">
            <a className="navbar-brand fw-bold" href="/">🛒 Mini-Market</a>
            <div className="ms-auto"><a className="nav-link" href="/products">Productos</a></div>
          </div>
        </nav>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
