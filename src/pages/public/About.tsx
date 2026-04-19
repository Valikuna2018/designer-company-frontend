import { useEffect, useState } from 'react';
import { api } from '../../services/api';

export const About = () => {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Assuming backend has a generic /site-info or similar endpoint
    // Or it might be hardcoded/specific. We'll fetch basic site info.
    api.get('/site-info')
      .then(res => {
        const item = Array.isArray(res.data) && res.data.find((r: any) => r.keyName?.toLowerCase() === 'abouttext');
        setContent(item?.value || 'About section content.');
      })
      .catch((err) => {
        console.error(err);
        setContent('We are a passionate team of designers and engineers committed to building the future of the web.');
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="fade-in container" style={{ padding: '4rem 2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '3.5rem', marginBottom: '3rem', textAlign: 'center' }}>About Us</h1>
      
      {loading ? (
        <div style={{ textAlign: 'center' }}>Loading...</div>
      ) : (
        <div style={{ fontSize: '1.2rem', lineHeight: 1.8 }}>
          {content.split('\n').map((paragraph: string, i: number) => (
            <p key={i} style={{ marginBottom: '1.5rem' }}>{paragraph}</p>
          ))}
        </div>
      )}
    </div>
  );
};
