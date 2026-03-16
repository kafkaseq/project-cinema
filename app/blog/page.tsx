"use client";
import Link from 'next/link';
import { articles } from './data';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { type: 'spring', stiffness: 100, damping: 20 } 
  }
};

export default function Blog() {
  return (
    <main style={{ 
      padding: '60px 20px', 
      fontFamily: '"Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif', 
      backgroundColor: '#fcfcfc', 
      minHeight: '100vh',
    }}>
      
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <motion.h1 
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          style={{ 
            color: '#1a1a1a', 
            fontSize: '3rem', 
            fontWeight: 'bold',
            borderBottom: '3px solid #e74c3c',
            display: 'inline-block',
            paddingBottom: '10px',
            margin: 0,
            marginBottom: '20px'
          }}
        >
          Blog Cinéma & Discussions
        </motion.h1>
        <br />
        <Link href="/blog/creer">
          <button style={{ padding: '10px 25px', backgroundColor: '#27ae60', color: 'white', border: 'none', borderRadius: '25px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1rem' }}>
            + Créer un article
          </button>
        </Link>
      </div>
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
          gap: '30px', 
          maxWidth: '1200px', 
          margin: '0 auto', 
        }}
      >
        {articles.map((article) => (
          <motion.article 
            key={article.id} 
            variants={itemVariants}
            whileHover={{ 
              scale: 1.03, 
              boxShadow: '0 15px 30px rgba(0,0,0,0.1)', 
            }}
            style={{ 
              backgroundColor: '#ffffff', 
              borderRadius: '15px', 
              overflow: 'hidden', 
              boxShadow: '0 8px 16px rgba(0,0,0,0.05)', 
              display: 'flex', 
              flexDirection: 'column', 
              transition: 'all 0.3s ease-in-out' 
            }}
          >
            <div style={{ height: '8px', background: 'linear-gradient(90deg, #e74c3c, #34495e)' }} />
            
            <div style={{ padding: '25px', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
              <h2 style={{ 
                color: '#2c3e50', 
                marginBottom: '15px', 
                fontSize: '1.6rem', 
                fontWeight: 'bold',
                lineHeight: '1.3'
              }}>
                {article.titre}
              </h2>
              <p style={{ 
                color: '#7f8c8d', 
                marginBottom: '20px', 
                fontSize: '1rem', 
                lineHeight: '1.7', 
                flexGrow: 1 
              }}>
                {article.extrait}
              </p>
              
              <div style={{ textAlign: 'right', marginTop: 'auto' }}>
                <Link href={`/blog/${article.id}`}>
                  <button 
                    style={{ 
                      padding: '12px 25px', 
                      backgroundColor: '#34495e', 
                      color: 'white', 
                      border: 'none', 
                      borderRadius: '25px', 
                      cursor: 'pointer', 
                      fontWeight: 'bold',
                      fontSize: '0.95rem',
                      transition: 'background-color 0.3s'
                    }}
                    onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#2c3e50')} 
                    onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#34495e')}
                  >
                    Lire la suite →
                  </button>
                </Link>
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </main>
  );
}