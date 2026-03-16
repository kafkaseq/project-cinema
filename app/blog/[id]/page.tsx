import Link from 'next/link';
import { articles, Article } from '../data';

export default async function DetailArticle({ params }: { params: { id: string } }) {
  const { id } = params;
  const article = articles.find((a: Article) => a.id.toString() === id);

  if (!article) {
    return (
      <main style={{ padding: '60px 20px', textAlign: 'center', fontFamily: 'sans-serif' }}>
        <h1>Article introuvable</h1>
        <Link href="/blog" style={{ color: '#3498db', textDecoration: 'none', fontWeight: 'bold' }}>
          ← Retour au blog
        </Link>
      </main>
    );
  }

  return (
    <main style={{ padding: '60px 20px', fontFamily: '"Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif', backgroundColor: '#fcfcfc', minHeight: '100vh' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', backgroundColor: '#ffffff', padding: '40px', borderRadius: '15px', boxShadow: '0 8px 16px rgba(0,0,0,0.05)' }}>
        <h1 style={{ color: '#1a1a1a', fontSize: '2.5rem', marginBottom: '20px', borderBottom: '3px solid #e74c3c', display: 'inline-block', paddingBottom: '10px' }}>
          {article.titre}
        </h1>
        <p style={{ color: '#555', fontSize: '1.2rem', lineHeight: '1.8', marginTop: '20px' }}>
          {article.extrait}
          <br /><br />
          Le reste du contenu de l&apos;article sera affiché ici.
        </p>
        <div style={{ marginTop: '40px' }}>
          <Link href="/blog">
            <button style={{ padding: '12px 25px', backgroundColor: '#34495e', color: 'white', border: 'none', borderRadius: '25px', cursor: 'pointer', fontWeight: 'bold' }}>
              ← Retour au blog
            </button>
          </Link>
        </div>
      </div>
    </main>
  );
}
