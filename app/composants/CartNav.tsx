"use client";
import Link from 'next/link';
import { useCart } from '../context/CartContext';

export default function CartNav() {
  const { panier } = useCart();

  return (
    <Link href="/panier" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center', gap: '5px', fontWeight: 'bold' }}>
      🛒 Panier ({panier.length})
    </Link>
  );
}