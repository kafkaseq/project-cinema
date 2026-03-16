"use client";
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { films, Film } from '../data';
import { useCart } from '../../context/CartContext';

export default function DetailFilm({ params }: { params: { id: string } }) {
  const { id } = params;
  const film = films.find((f: Film) => f.id.toString() === id);
  const { ajouterAuPanier } = useCart();
  const [message, setMessage] = useState('');

  const handleAddToCart = () => {
    if (film) {
      ajouterAuPanier(film);
      setMessage('Ajouté au panier !');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  if (!film) {
    return (
      <main style={{ padding: '60px 20px', textAlign: 'center', fontFamily: 'sans-serif' }}>
        <h1>Film introuvable</h1>
        <Link href="/boutique" style={{ color: '#3498db', textDecoration: 'none', fontWeight: 'bold' }}>
          ← Retour à la boutique
        </Link>
      </main>
    );
  }

  return (
    <main style={{ padding: '60px 20px', fontFamily: '"Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif', backgroundColor: '#fcfcfc', minHeight: '100vh' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', backgroundColor: '#ffffff', padding: '40px', borderRadius: '15px', boxShadow: '0 8px 16px rgba(0,0,0,0.05)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', alignItems: 'start' }}>
          <div>
            <Image 
              src={film.image} 
              alt={film.titre} 
              width={400}
              height={500}
              style={{ width: '100%', height: 'auto', objectFit: 'cover', borderRadius: '10px' }} 
            />
          </div>
          <div>
            <h1 style={{ color: '#1a1a1a', fontSize: '2.5rem', marginBottom: '20px', borderBottom: '3px solid #e74c3c', display: 'inline-block', paddingBottom: '10px' }}>
              {film.titre}
            </h1>
            <p style={{ color: '#e74c3c', fontSize: '2rem', fontWeight: 'bold', marginTop: '30px', marginBottom: '30px' }}>
              {film.prix}€
            </p>
            <p style={{ color: '#555', fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '30px' }}>
              {film.description}
            </p>
            <div style={{ display: 'flex', gap: '20px', marginTop: '40px' }}>
              <button 
                onClick={handleAddToCart}
                style={{ padding: '15px 30px', backgroundColor: '#e74c3c', color: 'white', border: 'none', borderRadius: '25px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1rem', transition: 'background-color 0.3s' }}
                onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#c0392b')}
                onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#e74c3c')}
              >
                🛒 Ajouter au panier
              </button>
              <Link href="/boutique">
                <button style={{ padding: '15px 30px', backgroundColor: '#34495e', color: 'white', border: 'none', borderRadius: '25px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1rem' }}>
                  ← Retour
                </button>
              </Link>
            </div>
            {message && (
              <p style={{ color: '#27ae60', fontWeight: 'bold', marginTop: '20px', fontSize: '1.1rem' }}>
                ✓ {message}
              </p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}