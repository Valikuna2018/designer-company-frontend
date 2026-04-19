import { useEffect, useState } from 'react';
import { api, getImageUrl } from '../../services/api';
import { Link } from 'react-router-dom';

export const Articles = () => {
  const [articles, setArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/articles')
      .then(res => setArticles(res.data.content || res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container fade-in" style={{ padding: '4rem 2rem' }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Insights & Articles</h1>
      <p className="text-muted" style={{ fontSize: '1.2rem', marginBottom: '3rem', maxWidth: '600px' }}>
        Thoughts on design, technology, and creating impactful digital experiences.
      </p>

      {loading ? (
        <div>Loading...</div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {articles.map(article => (
            <Link to={`/articles/${article.slug || article.id}`} key={article.id} className="card" style={{ display: 'flex', flexDirection: 'row', minHeight: '200px' }}>
              {article.coverImageUrl && (
                <div style={{ width: '300px', flexShrink: 0, background: 'var(--accent-color)' }}>
                  <img src={getImageUrl(article.coverImageUrl)} alt={article.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              )}
              <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>{article.title}</h2>
                <p className="text-muted" style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {/* If article has summary or content snippet */}
                  {article.summary || article.content.substring(0, 150) + '...'}
                </p>
                <div style={{ marginTop: '1rem', fontWeight: 500 }}>Read Article &rarr;</div>
              </div>
            </Link>
          ))}
          {articles.length === 0 && <p>No articles found.</p>}
        </div>
      )}
    </div>
  );
};
