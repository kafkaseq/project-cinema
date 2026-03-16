"use client";
import Link from 'next/link';
import { films, Film } from './data';
import { useCart } from '../context/CartContext';
import { motion, Variants } from 'framer-motion';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { type: 'spring' as any, stiffness: 100, damping: 20 } // eslint-disable-line @typescript-eslint/no-explicit-any
  }
};

export default function Boutique() {
  const { ajouterAuPanier } = useCart();

  return (
    <main style={{ padding: '60px 20px', fontFamily: '"Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif', backgroundColor: '#fcfcfc', minHeight: '100vh' }}>
      <div style={{ textAlign: 'center', marginBottom: '50px' }}>
        <motion.h1 
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          style={{ color: '#1a1a1a', fontSize: '3rem', fontWeight: 'bold', borderBottom: '3px solid #e74c3c', display: 'inline-block', paddingBottom: '10px', margin: 0 }}
        >
          Notre Boutique
        </motion.h1>
      </div>
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px', maxWidth: '1200px', margin: '0 auto' }}
      >
        {films.map((film: Film) => (
          <motion.div 
            key={film.id} 
            variants={itemVariants}
            whileHover={{ scale: 1.03, boxShadow: '0 15px 30px rgba(0,0,0,0.1)' }}
            style={{ backgroundColor: '#ffffff', borderRadius: '15px', overflow: 'hidden', boxShadow: '0 8px 16px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', transition: 'all 0.3s ease-in-out' }}
          >
            <div style={{ height: '8px', background: 'linear-gradient(90deg, #e74c3c, #34495e)' }} />
            
            <Link href={`/boutique/${film.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
              <img 
                src={film.image} 
                alt={film.titre} 
                style={{ width: '100%', height: '400px', objectFit: 'cover' }} 
              />
              <div style={{ padding: '20px' }}>
                <h2 style={{ color: '#2c3e50', marginBottom: '10px', fontSize: '1.4rem', fontWeight: 'bold', height: '55px', overflow: 'hidden' }}>
                  {film.titre}
                </h2>
                <p style={{ color: '#e74c3c', fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '15px' }}>
                  {film.prix}€
                </p>
              </div>
            </Link>
            
            <div style={{ padding: '0 20px 20px 20px', marginTop: 'auto' }}>
              <button 
                onClick={() => ajouterAuPanier(film)} 
                style={{ width: '100%', padding: '12px', backgroundColor: '#34495e', color: 'white', border: 'none', borderRadius: '25px', cursor: 'pointer', fontSize: '1rem', fontWeight: 'bold', transition: 'background-color 0.3s' }}
                onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#2c3e50')}
                onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#34495e')}
              >
                Ajouter au panier
              </button>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </main>
  );
}