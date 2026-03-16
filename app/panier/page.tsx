"use client";
import { useState } from 'react';
import { useCart, Film } from '../context/CartContext';

export default function Panier() {
  const { panier } = useCart();
  const [payer, setPayer] = useState(false);

  const gererPaiement = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPayer(true);
  };

  if (payer) {
    return (
      <main style={{ padding: '20px' }}>
        <h1>Merci pour votre commande !</h1>
        <p>Votre paiement a été traité avec succès.</p>
      </main>
    );
  }

  return (
    <main style={{ padding: '20px' }}>
      <h1>Votre Panier</h1>
      {panier.length === 0 ? (
        <p>Le panier est vide.</p>
      ) : (
        <div>
          <ul>
            {panier.map((film: Film, index: number) => (
              <li key={index} style={{ marginBottom: '10px' }}>
                {film.titre} - {film.prix}€
              </li>
            ))}
          </ul>
          
          <h2 style={{ marginTop: '20px' }}>Formulaire de paiement</h2>
          <form onSubmit={gererPaiement} style={{ display: 'flex', flexDirection: 'column', maxWidth: '300px', gap: '10px' }}>
            <input type="text" placeholder="Nom complet" required style={{ padding: '5px' }} />
            <input type="text" placeholder="Numéro de carte" required style={{ padding: '5px' }} />
            <input type="text" placeholder="Date d'expiration" required style={{ padding: '5px' }} />
            <button type="submit" style={{ padding: '10px', background: '#28a745', color: 'white', border: 'none', cursor: 'pointer' }}>
              Valider le paiement
            </button>
          </form>
        </div>
      )}
    </main>
  );
}