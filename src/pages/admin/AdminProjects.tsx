import { useEffect, useState } from 'react';
import { api, getImageUrl } from '../../services/api';
import { Plus, Edit, Trash2 } from 'lucide-react';

export const AdminProjects = () => {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingProject, setEditingProject] = useState<any | null>(null);

  // Form states
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [slug, setSlug] = useState('');
  const [published, setPublished] = useState(false);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [galleryImages, setGalleryImages] = useState<any[]>([]);
  const [pendingGalleryFiles, setPendingGalleryFiles] = useState<File[]>([]);
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = () => {
    setLoading(true);
    api.get('/admin/projects')
      .then(res => setProjects(res.data.content || res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  const handleEdit = (project: any) => {
    setEditingProject(project);
    setTitle(project.title);
    setDescription(project.description);
    setSlug(project.slug || '');
    setPublished(project.published || false);
    setCoverFile(null);
    setPendingGalleryFiles([]);
    fetchGallery(project.id);
  };

  const fetchGallery = (projectId: number) => {
    api.get(`/projects/${projectId}/images`)
      .then(res => setGalleryImages(res.data))
      .catch(console.error);
  };

  const handleUploadGallery = async (files: FileList | null) => {
    if (!files) return;
    
    if (editingProject.id === 'new') {
      // Buffer files for new project
      setPendingGalleryFiles(prev => [...prev, ...Array.from(files)]);
      return;
    }

    // Direct upload for existing project
    setUploadingGallery(true);
    try {
      for (let i = 0; i < files.length; i++) {
        const formData = new FormData();
        formData.append('file', files[i]);
        await api.post(`/admin/projects/${editingProject.id}/upload-image`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      }
      fetchGallery(editingProject.id);
    } catch (err) {
      alert('Error uploading gallery image');
      console.error(err);
    } finally {
      setUploadingGallery(false);
    }
  };

  const handleDeleteGallery = async (imageId: number) => {
    if (!confirm('Delete this gallery image?')) return;
    try {
      await api.delete(`/admin/projects/images/${imageId}`);
      if (editingProject) fetchGallery(editingProject.id);
    } catch (err) {
      alert('Error deleting gallery image');
      console.error(err);
    }
  };

  const handleAddNew = () => {
    setEditingProject({ id: 'new' });
    setTitle('');
    setDescription('');
    setSlug('');
    setPublished(false);
    setCoverFile(null);
    setGalleryImages([]);
    setPendingGalleryFiles([]);
  };

  const handleDelete = (id: number) => {
    if(confirm('Are you sure you want to delete this project?')) {
      api.delete(`/admin/projects/${id}`)
        .then(() => fetchProjects())
        .catch(alert);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    
    try {
      const isNew = editingProject.id === 'new';
      
      const formData = new FormData();
      formData.append('title', title);
      formData.append('description', description);
      formData.append('slug', slug);
      formData.append('published', published ? 'true' : 'false');
      if (coverFile) {
        formData.append('coverImage', coverFile);
      }

      if (isNew) {
        const res = await api.post('/admin/projects', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        
        // If there are pending gallery images, upload them now
        const newProjectId = res.data.id;
        if (newProjectId && pendingGalleryFiles.length > 0) {
          for (const file of pendingGalleryFiles) {
            const galleryFormData = new FormData();
            galleryFormData.append('file', file);
            await api.post(`/admin/projects/${newProjectId}/upload-image`, galleryFormData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
          }
        }
      } else {
        await api.put(`/admin/projects/${editingProject.id}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      }

      setEditingProject(null);
      fetchProjects();
    } catch (err) {
      alert('Error saving project');
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  if (editingProject) {
    return (
      <div className="fade-in">
        <h1 style={{ fontSize: '2rem', marginBottom: '2rem' }}>
          {editingProject.id === 'new' ? 'Add New Project' : 'Edit Project'}
        </h1>
        
        <form onSubmit={handleSave} className="card" style={{ padding: '2rem', maxWidth: '800px' }}>
          <div className="form-group">
            <label className="form-label">Title</label>
            <input type="text" className="form-input" value={title} onChange={e => setTitle(e.target.value)} required />
          </div>
          <div className="form-group">
            <label className="form-label">Slug</label>
            <input type="text" className="form-input" value={slug} onChange={e => setSlug(e.target.value)} placeholder="e.g. modern-villa-redesign" />
          </div>
          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea className="form-textarea" rows={6} value={description} onChange={e => setDescription(e.target.value)} required></textarea>
          </div>
          <div className="form-group">
            <label className="form-label">Cover Image (Leave empty to keep current)</label>
            <input type="file" className="form-input" onChange={e => setCoverFile(e.target.files?.[0] || null)} accept="image/*" />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <input type="checkbox" id="published" checked={published} onChange={e => setPublished(e.target.checked)} style={{ width: 'auto' }} />
            <label htmlFor="published" style={{ margin: 0, fontWeight: 500, cursor: 'pointer' }}>Publish to customer site</label>
          </div>

          <div style={{ marginTop: '2rem', borderTop: '1px solid var(--border-color)', paddingTop: '2rem' }}>
            <h3 style={{ marginBottom: '1rem' }}>Project Gallery</h3>
            
            {/* Show pending files for new projects or real images for existing */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
              {editingProject.id !== 'new' ? (
                galleryImages.map(img => (
                  <div key={img.id} style={{ position: 'relative', height: '100px', borderRadius: '8px', overflow: 'hidden' }}>
                    <img src={getImageUrl(img.imageUrl)} alt="Gallery" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <button 
                      type="button"
                      onClick={() => handleDeleteGallery(img.id)}
                      style={{ position: 'absolute', top: '4px', right: '4px', background: '#ef4444', color: 'white', border: 'none', borderRadius: '4px', padding: '2px', cursor: 'pointer' }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))
              ) : (
                pendingGalleryFiles.map((file, idx) => (
                  <div key={idx} style={{ position: 'relative', height: '100px', borderRadius: '8px', overflow: 'hidden', background: 'var(--card-bg)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', textAlign: 'center', padding: '5px' }}>
                    {file.name}
                    <button 
                      type="button"
                      onClick={() => setPendingGalleryFiles(prev => prev.filter((_, i) => i !== idx))}
                      style={{ position: 'absolute', top: '4px', right: '4px', background: '#ef4444', color: 'white', border: 'none', borderRadius: '4px', padding: '2px', cursor: 'pointer' }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="form-group">
              <label className="form-label">{editingProject.id === 'new' ? 'Add Gallery Images (Uploads after saving)' : 'Add Gallery Images'}</label>
              <input 
                type="file" 
                className="form-input" 
                multiple 
                accept="image/*" 
                disabled={uploadingGallery}
                onChange={e => handleUploadGallery(e.target.files)} 
              />
              {uploadingGallery && <p style={{ fontSize: '0.8rem', color: 'var(--accent-color)', marginTop: '0.5rem' }}>Uploading...</p>}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
            <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Save Project'}</button>
            <button type="button" className="btn btn-outline" onClick={() => setEditingProject(null)}>Cancel</button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="fade-in">
      <div className="flex justify-between items-center" style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem' }}>Projects</h1>
        <button className="btn btn-primary flex items-center gap-1" onClick={handleAddNew}>
          <Plus size={18} /> Add New
        </button>
      </div>

      {loading ? <div>Loading...</div> : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {projects.map(p => (
            <div key={p.id} className="card" style={{ overflow: 'hidden' }}>
              <div style={{ height: '180px', background: 'var(--accent-color)' }}>
                {p.coverImageUrl && <img src={getImageUrl(p.coverImageUrl)} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
              </div>
              <div style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                  <h3 style={{ fontSize: '1.2rem', margin: 0 }}>{p.title}</h3>
                  <span style={{ fontSize: '0.75rem', padding: '0.15rem 0.4rem', borderRadius: '4px', background: p.published ? '#10b981' : '#6b7280', color: 'white' }}>
                    {p.published ? 'Published' : 'Draft'}
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                  <button className="btn btn-outline" style={{ flex: 1, padding: '0.5rem' }} onClick={() => handleEdit(p)}>
                    <Edit size={16} /> Edit
                  </button>
                  <button className="btn btn-outline" style={{ color: '#ef4444', borderColor: '#ef4444', padding: '0.5rem' }} onClick={() => handleDelete(p.id)}>
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
          {projects.length === 0 && <p className="text-muted">No projects found. Create one!</p>}
        </div>
      )}
    </div>
  );
};
