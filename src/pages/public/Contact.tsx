import { useEffect, useState } from 'react';
import { api } from '../../services/api';
import { MapPin, Phone, Mail } from 'lucide-react';

export const Contact = () => {
  const [contactInfo, setContactInfo] = useState<any>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/site-info')
      .then(res => {
        if (Array.isArray(res.data)) {
          const getVal = (key: string) => res.data.find((r: any) => r.keyName?.toLowerCase() === key)?.value;
          setContactInfo({
            phone: getVal('phone') || '+1 234 567 890',
            email: getVal('email') || 'hello@designercompany.com',
            address: getVal('address') || '123 Design Avenue, Creative City'
          });
        }
      })
      .catch((err) => {
        console.error(err);
        setContactInfo({
          phone: '+1 234 567 890',
          email: 'hello@designercompany.com',
          address: '123 Design Avenue, Creative City'
        });
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="fade-in container flex" style={{ padding: '6rem 2rem', gap: '4rem', flexWrap: 'wrap' }}>
      <div style={{ flex: '1 1 300px' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>Let's Talk.</h1>
        <p className="text-muted" style={{ fontSize: '1.2rem', marginBottom: '3rem' }}>
          Have a project in mind? We'd love to hear about it. Reach out to us using the details below.
        </p>

        {loading ? (
          <div>Loading contact info...</div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div className="flex items-center gap-2">
              <div style={{ padding: '1rem', background: 'var(--card-bg)', borderRadius: '12px' }}>
                 <Mail size={24} />
              </div>
              <div>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Email</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 500 }}>{contactInfo.email}</div>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <div style={{ padding: '1rem', background: 'var(--card-bg)', borderRadius: '12px' }}>
                 <Phone size={24} />
              </div>
              <div>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Phone</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 500 }}>{contactInfo.phone}</div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div style={{ padding: '1rem', background: 'var(--card-bg)', borderRadius: '12px' }}>
                 <MapPin size={24} />
              </div>
              <div>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Address</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 500 }}>{contactInfo.address}</div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div style={{ flex: '1 1 400px' }}>
        <div className="card" style={{ padding: '3rem' }}>
          <h2 style={{ marginBottom: '2rem' }}>Send a Message</h2>
          <form onSubmit={e => e.preventDefault()}>
            <div className="form-group">
              <label className="form-label">Name</label>
              <input type="text" className="form-input" placeholder="John Doe" />
            </div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input type="email" className="form-input" placeholder="john@example.com" />
            </div>
            <div className="form-group">
              <label className="form-label">Message</label>
              <textarea className="form-textarea" rows={5} placeholder="Tell us about your project..."></textarea>
            </div>
            <button className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>Submit Inquiry</button>
          </form>
        </div>
      </div>
    </div>
  );
};
