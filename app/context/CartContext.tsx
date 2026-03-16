"use client";
import { createContext, useContext, useState } from 'react';

export interface Film {
  id: number;
  titre: string;
  prix: number;
  image: string;
}

interface CartContextType {
  panier: Film[];
  ajouterAuPanier: (film: Film) => void;
  message: string;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [panier, setPanier] = useState<Film[]>([]);
  const [message, setMessage] = useState("");

  const ajouterAuPanier = (film: Film) => {
    setPanier((prev) => [...prev, film]);
    setMessage(`${film.titre} a été ajouté au panier !`);
    setTimeout(() => {
      setMessage("");
    }, 3000);
  };

  return (
    <CartContext.Provider value={{ panier, ajouterAuPanier, message }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}