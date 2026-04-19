import { useEffect, useState } from 'react';
import { api } from '../../services/api';

export const SiteInfo = () => {
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    address: '',
    aboutText: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    api.get('/site-info')
      .then(res => {
        if (Array.isArray(res.data)) {
          const getVal = (key: string) => res.data.find((r: any) => r.keyName?.toLowerCase() === key)?.value;
          setFormData({
            email: getVal('email') || '',
            phone: getVal('phone') || '',
            address: getVal('address') || '',
            aboutText: getVal('abouttext') || ''
          });
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    
    try {
      await Promise.all(Object.entries(formData).map(([key, value]) => {
        return api.put(`/admin/site-info/${key}`, { keyName: key, value: value || '' });
      }));
      setMessage('Site info updated successfully!');
    } catch (err) {
      setMessage('Error saving site info.');
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="fade-in">
      <h1 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Manage Site Info</h1>
      
      {message && (
        <div style={{ padding: '1rem', background: 'var(--accent-color)', color: 'var(--bg-color)', borderRadius: '8px', marginBottom: '2rem' }}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="card" style={{ padding: '2rem', maxWidth: '800px' }}>
        <div className="form-group">
          <label className="form-label">Contact Email</label>
          <input 
            type="email" 
            className="form-input" 
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
        </div>
        <div className="form-group">
          <label className="form-label">Contact Phone</label>
          <input 
            type="text" 
            className="form-input" 
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
          />
        </div>
        <div className="form-group">
          <label className="form-label">Office Address</label>
          <input 
            type="text" 
            className="form-input" 
            value={formData.address}
            onChange={(e) => setFormData({...formData, address: e.target.value})}
          />
        </div>
        <div className="form-group">
          <label className="form-label">About Us Text</label>
          <textarea 
            className="form-textarea" 
            rows={8}
            value={formData.aboutText}
            onChange={(e) => setFormData({...formData, aboutText: e.target.value})}
          ></textarea>
        </div>
        
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
    </div>
  );
};
