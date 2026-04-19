import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/projects', label: 'Projects' },
    { path: '/articles', label: 'Articles' },
    { path: '/about', label: 'About Us' },
    { path: '/contact', label: 'Contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/' && location.pathname !== '/') return false;
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="navbar">
      <div className="container flex justify-between items-center" style={{ width: '100%' }}>
        <Link to="/" className="brand flex items-center gap-2" style={{ fontWeight: 700, fontSize: '1.5rem', letterSpacing: '-0.03em' }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--text-color)', color: 'var(--bg-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem' }}>
            H
          </div>
          Homa&Company.
        </Link>

        {/* Desktop Nav */}
        <div className="nav-links flex gap-4" style={{ display: 'none' }}>
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path}
              style={{
                fontWeight: 500,
                opacity: isActive(link.path) ? 1 : 0.7,
                borderBottom: isActive(link.path) ? '2px solid var(--text-color)' : '2px solid transparent',
                paddingBottom: 4
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Mobile menu toggle would go here, omitting for simplicity in this artifact, but providing basic icon */}
        <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Basic responsive styles hack for artifacts since CSS modules are not fully set up */}
      <style>{`
        @media (min-width: 768px) {
          .nav-links { display: flex !important; }
          .mobile-toggle { display: none; }
        }
        .mobile-menu {
          position: absolute;
          top: var(--nav-height);
          left: 0;
          right: 0;
          background: var(--card-bg);
          padding: 2rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          box-shadow: var(--shadow-sm);
        }
      `}</style>
      
      {isOpen && (
        <div className="mobile-menu">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path}
              onClick={() => setIsOpen(false)}
              style={{
                fontSize: '1.2rem',
                fontWeight: isActive(link.path) ? 600 : 400,
                color: isActive(link.path) ? 'var(--text-color)' : 'var(--text-muted)'
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};
