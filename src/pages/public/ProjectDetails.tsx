import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api, getImageUrl } from '../../services/api';
import { ArrowLeft } from 'lucide-react';

export const ProjectDetails = () => {
  const { slug } = useParams();
  const [project, setProject] = useState<any>(null);
  const [gallery, setGallery] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch project details
    api.get(`/projects/${slug}`)
      .then(res => {
        setProject(res.data);
        // Once we have the project ID, fetch its gallery
        return api.get(`/projects/${res.data.id}/images`);
      })
      .then(res => setGallery(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="container" style={{ padding: '8rem 2rem' }}>Loading project details...</div>;
  if (!project) return <div className="container" style={{ padding: '8rem 2rem' }}>Project not found.</div>;

  return (
    <div className="fade-in">
      {/* Cover */}
      <div style={{ height: '60vh', background: 'var(--accent-color)', position: 'relative' }}>
        {project.coverImageUrl && (
          <img src={getImageUrl(project.coverImageUrl)} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8 }} />
        )}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '4rem 2rem', background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)' }}>
          <div className="container">
            <Link to="/projects" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: '#fff', marginBottom: '2rem', fontWeight: 500 }}>
              <ArrowLeft size={16} /> Back to Projects
            </Link>
            <h1 style={{ color: '#fff', fontSize: '4rem' }}>{project.title}</h1>
          </div>
        </div>
      </div>

      <div className="container" style={{ padding: '4rem 2rem' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.2rem', lineHeight: 1.8 }}>
          <p>{project.description}</p>
        </div>
        
        {/* Gallery */}
        {gallery && gallery.length > 0 && (
          <div style={{ marginTop: '4rem' }}>
            <h3 style={{ marginBottom: '2rem', textAlign: 'center' }}>Gallery</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
              {gallery.map((img: any) => (
                <div key={img.id} style={{ height: '300px', borderRadius: '12px', overflow: 'hidden' }}>
                  <img src={getImageUrl(img.imageUrl)} alt={`Gallery ${img.id}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
