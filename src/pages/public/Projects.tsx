import { useEffect, useState } from 'react';
import { api, getImageUrl } from '../../services/api';
import { Link } from 'react-router-dom';

export const Projects = () => {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/projects')
      .then(res => setProjects(res.data.content || res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container fade-in" style={{ padding: '4rem 2rem' }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Our Work</h1>
      <p className="text-muted" style={{ fontSize: '1.2rem', marginBottom: '3rem', maxWidth: '600px' }}>
        A collection of our finest design and development projects, crafted with precision.
      </p>

      {loading ? (
        <div>Loading...</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2rem' }}>
          {projects.map(project => (
            <Link to={`/projects/${project.slug || project.id}`} key={project.id} className="card" style={{ display: 'block' }}>
              <div style={{ height: '300px', background: 'var(--accent-color)' }}>
                 {project.coverImageUrl ? (
                  <img src={getImageUrl(project.coverImageUrl)} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : null}
              </div>
              <div style={{ padding: '1.5rem' }}>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{project.title}</h2>
                <p className="text-muted" style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {project.description}
                </p>
              </div>
            </Link>
          ))}
          {projects.length === 0 && <p>No projects found.</p>}
        </div>
      )}
    </div>
  );
};
