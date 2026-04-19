import { useEffect, useState } from 'react';
import { api, getImageUrl } from '../../services/api';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  description: string;
  coverImage: string;
  slug: string;
}

export const Home = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch featured/recent projects
    api.get('/projects?size=3')
      .then(res => {
        // Assuming Spring Data REST or a custom wrapper returns content
        setProjects(res.data.content || res.data);
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="hero" style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '0 2rem' }}>
        <h1 style={{ fontSize: '4rem', marginBottom: '1rem', maxWidth: '800px', lineHeight: 1.1 }}>
          Designing the Future of Digital Experiences.
        </h1>
        <p className="text-muted" style={{ fontSize: '1.2rem', marginBottom: '2rem', maxWidth: '600px' }}>
          We are a premium design agency specializing in unique, bold, and modern interfaces that captivate and convert.
        </p>
        <Link to="/projects" className="btn btn-primary">
          View Our Work <ArrowRight size={18} style={{ marginLeft: 8 }} />
        </Link>
      </section>

      {/* Featured Projects */}
      <section className="container" style={{ paddingBottom: '6rem' }}>
        <div className="flex justify-between items-center" style={{ marginBottom: '3rem' }}>
          <h2>Featured Projects</h2>
          <Link to="/projects" style={{ fontWeight: 500, display: 'flex', alignItems: 'center', gap: 4 }}>
            View all <ArrowRight size={16} />
          </Link>
        </div>
        
        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem 0' }}>Loading projects...</div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
            {projects.map(project => (
              <Link to={`/projects/${project.slug || project.id}`} key={project.id} className="card" style={{ display: 'block' }}>
                <div style={{ height: '240px', background: '#333', overflow: 'hidden' }}>
                  {project.coverImage ? (
                    <img 
                      src={getImageUrl(project.coverImage)} 
                      alt={project.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  ) : (
                    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#888' }}>No Image</div>
                  )}
                </div>
                <div style={{ padding: '1.5rem' }}>
                  <h3 style={{ marginBottom: '0.5rem' }}>{project.title}</h3>
                  <p className="text-muted" style={{ fontSize: '0.9rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {project.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
