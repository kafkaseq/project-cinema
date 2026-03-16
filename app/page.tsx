"use client";
import Link from 'next/link';
// root page should import blog articles from the blog folder
import { articles } from './blog/data';
import { motion, Variants } from 'framer-motion';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: { 
    opacity: 1, 
    x: 0, 
    transition: { type: 'spring', stiffness: 100 } 
  }
};

export default function Blog() {
  return (
    <main style={{ padding: '40px', fontFamily: 'sans-serif', backgroundColor: '#f9f9f9', minHeight: '100vh' }}>
      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ textAlign: 'center', color: '#2c3e50', marginBottom: '40px' }}
      >
        Blog Cinéma & Discussions
      </motion.h1>
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ maxWidth: '800px', margin: '0 auto' }}
      >
        {articles.map((article) => (
          <motion.article 
            key={article.id} 
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            style={{ borderBottom: '1px solid #eee', padding: '20px', marginBottom: '15px', borderRadius: '8px', backgroundColor: '#fff', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}
          >
            <h2 style={{ color: '#34495e', marginBottom: '10px' }}>{article.titre}</h2>
            <p style={{ color: '#7f8c8d', marginBottom: '15px' }}>{article.extrait}</p>
            <Link href={`/blog/${article.id}`}>
              <button style={{ padding: '10px 20px', backgroundColor: '#3498db', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>
                Lire la suite
              </button>
            </Link>
          </motion.article>
        ))}
      </motion.div>
    </main>
  );
}