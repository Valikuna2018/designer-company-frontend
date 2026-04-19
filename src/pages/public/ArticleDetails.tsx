import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api, getImageUrl } from '../../services/api';
import { ArrowLeft } from 'lucide-react';

export const ArticleDetails = () => {
  const { slug } = useParams();
  const [article, setArticle] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/articles/${slug}`)
      .then(res => setArticle(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="container" style={{ padding: '8rem 2rem' }}>Loading article...</div>;
  if (!article) return <div className="container" style={{ padding: '8rem 2rem' }}>Article not found.</div>;

  return (
    <div className="fade-in container" style={{ padding: '4rem 2rem', maxWidth: '800px' }}>
      <Link to="/articles" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--text-muted)', marginBottom: '2rem', fontWeight: 500 }}>
        <ArrowLeft size={16} /> Back to Articles
      </Link>
      
      <h1 style={{ fontSize: '3.5rem', marginBottom: '2rem', lineHeight: 1.2 }}>{article.title}</h1>
      
      {article.coverImageUrl && (
        <div style={{ width: '100%', height: '400px', marginBottom: '3rem', borderRadius: '16px', overflow: 'hidden' }}>
          <img src={getImageUrl(article.coverImageUrl)} alt={article.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      )}

      {/* Usually this would be dangerouslySetInnerHTML if it's HTML from a WYSIWYG editor */}
      <div style={{ fontSize: '1.2rem', lineHeight: 1.8, color: 'var(--text-color)' }}>
        {article.content.split('\n').map((paragraph: string, i: number) => (
            <p key={i} style={{ marginBottom: '1.5rem' }}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
};
