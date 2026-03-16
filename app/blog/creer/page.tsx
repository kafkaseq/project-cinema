"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { articles } from '../data';

export default function CreerArticle() {
  const [titre, setTitre] = useState('');
  const [extrait, setExtrait] = useState('');
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nouvelArticle = {
      id: articles.length + 1,
      titre,
      extrait,
    };
    articles.push(nouvelArticle);
    router.push('/blog');
  };

  return (
    <main style={{ padding: '60px 20px', fontFamily: '"Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif', backgroundColor: '#fcfcfc', minHeight: '100vh' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: '#ffffff', padding: '40px', borderRadius: '15px', boxShadow: '0 8px 16px rgba(0,0,0,0.05)' }}>
        <h1 style={{ color: '#1a1a1a', fontSize: '2rem', marginBottom: '30px', borderBottom: '3px solid #e74c3c', display: 'inline-block', paddingBottom: '10px' }}>
          Créer un nouvel article
        </h1>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', color: '#2c3e50', fontWeight: 'bold' }}>Titre</label>
            <input 
              type="text" 
              value={titre}
              onChange={(e) => setTitre(e.target.value)}
              required 
              style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ccc', fontSize: '1rem' }} 
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', color: '#2c3e50', fontWeight: 'bold' }}>Extrait</label>
            <textarea 
              value={extrait}
              onChange={(e) => setExtrait(e.target.value)}
              required 
              rows={5}
              style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ccc', fontSize: '1rem', resize: 'vertical' }} 
            />
          </div>
          <button type="submit" style={{ padding: '15px', backgroundColor: '#e74c3c', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '1.1rem', fontWeight: 'bold', marginTop: '10px' }}>
            Publier
          </button>
        </form>
      </div>
    </main>
  );
}