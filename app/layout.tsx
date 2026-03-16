import Link from 'next/link';
import { CartProvider } from './context/CartContext';
import AuthProvider from './context/AuthProvider';
import BoutonConnexion from './BoutonConnexion';
import CartNav from './composants/CartNav';
import Toast from './composants/Toast';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body style={{ margin: 0, padding: 0, backgroundColor: '#fcfcfc', fontFamily: '"Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif' }}>
        <AuthProvider>
          <CartProvider>
            <nav style={{ 
              padding: '15px 40px', 
              backgroundColor: '#ffffff', 
              boxShadow: '0 4px 15px rgba(0,0,0,0.05)', 
              display: 'flex', 
              justifyContent: 'space-between',
              alignItems: 'center',
              position: 'sticky',
              top: 0,
              zIndex: 1000
            }}>
              <div>
                <Link href="/" style={{ textDecoration: 'none', color: '#e74c3c', fontSize: '1.6rem', fontWeight: 'bold', letterSpacing: '-0.5px' }}>
                  CinéMania
                </Link>
              </div>

              <div style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '40px' }}>
                <Link href="/boutique" style={{ textDecoration: 'none', color: '#2c3e50', fontWeight: '600', fontSize: '1.1rem', transition: 'color 0.2s' }}>
                  Boutique
                </Link>
                <Link href="/blog" style={{ textDecoration: 'none', color: '#2c3e50', fontWeight: '600', fontSize: '1.1rem', transition: 'color 0.2s' }}>
                  Blog
                </Link>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px', paddingLeft: '20px', borderLeft: '1px solid #eee' }}>
                  <CartNav />
                  <BoutonConnexion />
                </div>
              </div>
            </nav>
            {children}
            <Toast />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}