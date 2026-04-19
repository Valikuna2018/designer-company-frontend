import { useEffect, useState } from 'react';
import { api, getImageUrl } from '../../services/api';
import { Plus, Edit, Trash2 } from 'lucide-react';

export const AdminArticles = () => {
  const [articles, setArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingArticle, setEditingArticle] = useState<any | null>(null);

  // Form states
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [summary, setSummary] = useState('');
  const [slug, setSlug] = useState('');
  const [published, setPublished] = useState(false);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = () => {
    setLoading(true);
    api.get('/admin/articles')
      .then(res => setArticles(res.data.content || res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  const handleEdit = (article: any) => {
    setEditingArticle(article);
    setTitle(article.title);
    setContent(article.content);
    setSummary(article.summary || '');
    setSlug(article.slug || '');
    setPublished(article.published || false);
    setCoverFile(null);
  };

  const handleAddNew = () => {
    setEditingArticle({ id: 'new' });
    setTitle('');
    setContent('');
    setSummary('');
    setSlug('');
    setPublished(false);
    setCoverFile(null);
  };

  const handleDelete = (id: number) => {
    if(confirm('Are you sure you want to delete this article?')) {
      api.delete(`/admin/articles/${id}`)
        .then(() => fetchArticles())
        .catch(alert);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    
    try {
      const isNew = editingArticle.id === 'new';
      
      const formData = new FormData();
      formData.append('title', title);
      formData.append('content', content);
      formData.append('summary', summary);
      formData.append('slug', slug);
      formData.append('published', published ? 'true' : 'false');
      if (coverFile) {
        formData.append('coverImage', coverFile);
      }

      if (isNew) {
        await api.post('/admin/articles', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      } else {
        await api.put(`/admin/articles/${editingArticle.id}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      }

      setEditingArticle(null);
      fetchArticles();
    } catch (err) {
      alert('Error saving article');
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  if (editingArticle) {
    return (
      <div className="fade-in">
        <h1 style={{ fontSize: '2rem', marginBottom: '2rem' }}>
          {editingArticle.id === 'new' ? 'Add New Article' : 'Edit Article'}
        </h1>
        
        <form onSubmit={handleSave} className="card" style={{ padding: '2rem', maxWidth: '800px' }}>
          <div className="form-group">
            <label className="form-label">Title</label>
            <input type="text" className="form-input" value={title} onChange={e => setTitle(e.target.value)} required />
          </div>
          <div className="form-group">
            <label className="form-label">Slug</label>
            <input type="text" className="form-input" value={slug} onChange={e => setSlug(e.target.value)} placeholder="e.g. design-trends-2026" />
          </div>
          <div className="form-group">
            <label className="form-label">Summary (optional)</label>
            <textarea className="form-textarea" rows={3} value={summary} onChange={e => setSummary(e.target.value)}></textarea>
          </div>
          <div className="form-group">
            <label className="form-label">Full Content</label>
            <textarea className="form-textarea" rows={12} value={content} onChange={e => setContent(e.target.value)} required></textarea>
          </div>
          <div className="form-group">
            <label className="form-label">Cover Image (Leave empty to keep current)</label>
            <input type="file" className="form-input" onChange={e => setCoverFile(e.target.files?.[0] || null)} accept="image/*" />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <input type="checkbox" id="published" checked={published} onChange={e => setPublished(e.target.checked)} style={{ width: 'auto' }} />
            <label htmlFor="published" style={{ margin: 0, fontWeight: 500, cursor: 'pointer' }}>Publish to customer site</label>
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
            <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Save Article'}</button>
            <button type="button" className="btn btn-outline" onClick={() => setEditingArticle(null)}>Cancel</button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="fade-in">
      <div className="flex justify-between items-center" style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem' }}>Articles</h1>
        <button className="btn btn-primary flex items-center gap-1" onClick={handleAddNew}>
          <Plus size={18} /> Add New
        </button>
      </div>

      {loading ? <div>Loading...</div> : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {articles.map(a => (
            <div key={a.id} className="card flex items-center justify-between" style={{ padding: '1.5rem' }}>
              <div className="flex items-center gap-4">
                {a.coverImageUrl && (
                  <div style={{ width: '80px', height: '80px', borderRadius: '8px', overflow: 'hidden', flexShrink: 0 }}>
                    <img src={getImageUrl(a.coverImageUrl)} alt={a.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                )}
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                    <h3 style={{ margin: 0 }}>{a.title}</h3>
                    <span style={{ fontSize: '0.75rem', padding: '0.15rem 0.4rem', borderRadius: '4px', background: a.published ? '#10b981' : '#6b7280', color: 'white' }}>
                      {a.published ? 'Published' : 'Draft'}
                    </span>
                  </div>
                  <div className="text-muted" style={{ fontSize: '0.9rem' }}>Slug: {a.slug}</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button className="btn btn-outline" style={{ padding: '0.5rem' }} onClick={() => handleEdit(a)}>
                  <Edit size={16} /> Edit
                </button>
                <button className="btn btn-outline" style={{ color: '#ef4444', borderColor: '#ef4444', padding: '0.5rem' }} onClick={() => handleDelete(a.id)}>
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
          {articles.length === 0 && <p className="text-muted">No articles found. Create one!</p>}
        </div>
      )}
    </div>
  );
};
