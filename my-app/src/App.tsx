import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import { UserPlus, Users, LayoutDashboard } from 'lucide-react';
import RegisterPage from './pages/RegisterPage';
import UserListPage from './pages/UserListPage';

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="glass-card" style={{ borderRadius: 0, borderTop: 'none', borderLeft: 'none', borderRight: 'none', marginBottom: '2rem' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ background: 'var(--primary)', padding: '8px', borderRadius: '10px' }}>
                <LayoutDashboard size={20} color="white" />
              </div>
              <span style={{ fontWeight: 700, fontSize: '1.25rem', letterSpacing: '-0.025em' }}>HUB Negócios</span>
            </div>
            
            <div style={{ display: 'flex', gap: '2rem' }}>
              <NavLink 
                to="/" 
                style={({ isActive }) => ({
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  color: isActive ? 'var(--primary)' : 'var(--text-muted)',
                  textDecoration: 'none',
                  fontWeight: 600,
                  fontSize: '0.875rem'
                })}
              >
                <UserPlus size={18} /> Cadastro
              </NavLink>
              <NavLink 
                to="/usuarios" 
                style={({ isActive }) => ({
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  color: isActive ? 'var(--primary)' : 'var(--text-muted)',
                  textDecoration: 'none',
                  fontWeight: 600,
                  fontSize: '0.875rem'
                })}
              >
                <Users size={18} /> Usuários
              </NavLink>
            </div>
          </div>
        </nav>

        <main>
          <Routes>
            <Route path="/" element={<RegisterPage />} />
            <Route path="/usuarios" element={<UserListPage />} />
          </Routes>
        </main>

        <footer style={{ marginTop: 'auto', padding: '3rem 1rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
          <p>© 2024 HUB Negócios MVP. Todos os direitos reservados.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
