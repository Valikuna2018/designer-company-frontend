import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Home } from './pages/public/Home';

// Lazy loading or direct imports for a small project is fine
import { Projects } from './pages/public/Projects';
import { ProjectDetails } from './pages/public/ProjectDetails';
import { Articles } from './pages/public/Articles';
import { ArticleDetails } from './pages/public/ArticleDetails';
import { About } from './pages/public/About';
import { Contact } from './pages/public/Contact';

import { Login } from './pages/admin/Login';
import { SiteInfo } from './pages/admin/SiteInfo';
import { AdminProjects } from './pages/admin/AdminProjects';
import { AdminArticles } from './pages/admin/AdminArticles';
const Dashboard = () => <div><h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Dashboard</h2><p className="text-muted">Welcome to the admin panel. Use the sidebar to navigate to the data you want to manage.</p></div>;

const PublicLayout = () => (
  <>
    <Navbar />
    <main style={{ paddingTop: 'var(--nav-height)' }}>
      <Outlet />
    </main>
    <footer style={{ padding: '4rem 2rem', textAlign: 'center', color: 'var(--text-muted)', borderTop: '1px solid var(--border-color)', marginTop: '4rem' }}>
      © {new Date().getFullYear()} Designer Company. All rights reserved.
    </footer>
  </>
);

const AdminLayout = () => {
  const { isAuthenticated, logout } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-color)' }}>
      {/* Admin Sidebar */}
      <aside style={{ width: 260, borderRight: '1px solid var(--border-color)', background: 'var(--card-bg)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h2 style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>Admin Panel</h2>
          <a href="/admin/dashboard" style={{ fontWeight: 500 }}>Dashboard</a>
          <a href="/admin/site-info" style={{ fontWeight: 500 }}>Site Info</a>
          <a href="/admin/projects" style={{ fontWeight: 500 }}>Projects</a>
          <a href="/admin/articles" style={{ fontWeight: 500 }}>Articles</a>
          <div style={{ marginTop: 'auto' }}>
            <button className="btn btn-outline" style={{ width: '100%' }} onClick={logout}>Logout</button>
          </div>
        </div>
      </aside>
      <main style={{ flex: 1, padding: '3rem' }}>
        <Outlet />
      </main>
    </div>
  );
};

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:slug" element={<ProjectDetails />} />
        <Route path="/articles" element={<Articles />} />
        <Route path="/articles/:slug" element={<ArticleDetails />} />
      </Route>

      {/* Admin Auth Route */}
      <Route path="/admin/login" element={<Login />} />

      {/* Protected Admin Routes */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="site-info" element={<SiteInfo />} />
        <Route path="projects" element={<AdminProjects />} />
        <Route path="articles" element={<AdminArticles />} />
      </Route>
    </Routes>
  );
}

export default App;
