import React from 'react';
import { Users, Trash2, MapPin, Briefcase, Mail, Clock } from 'lucide-react';
import { useUsers } from '../hooks/useUsers';

const UserListPage: React.FC = () => {
  const { usuarios, deleteUsuario } = useUsers();

  return (
    <div className="container" style={{ maxWidth: '1000px', margin: '2rem auto', padding: '0 1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h2 style={{ fontSize: '1.875rem', fontWeight: 700 }}>Usuários Cadastrados</h2>
          <p style={{ color: 'var(--text-muted)' }}>Total de {usuarios.length} profissionais no Hub.</p>
        </div>
        <Users size={32} color="var(--primary)" />
      </div>

      {usuarios.length === 0 ? (
        <div className="glass-card animate-fade-in" style={{ padding: '4rem', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.125rem' }}>Nenhum usuário cadastrado ainda.</p>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.5rem'
        }}>
          {usuarios.map(user => (
            <div key={user.id} className="glass-card animate-fade-in" style={{ padding: '1.5rem', position: 'relative' }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
                <div style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '50%',
                  background: 'var(--glass-border)',
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {user.foto_url ? (
                    <img src={user.foto_url} alt={user.nome} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <Users size={24} color="var(--text-muted)" />
                  )}
                </div>
                <div>
                  <h3 style={{ fontSize: '1.125rem', fontWeight: 600 }}>{user.nome}</h3>
                  <p style={{ color: 'var(--primary)', fontSize: '0.875rem', fontWeight: 500 }}>
                    {user.profissao === 'dev' ? 'Desenvolvedor' :
                      user.profissao === 'designer' ? 'UI/UX Designer' :
                        user.profissao === 'analista' ? 'Analista de Dados' : 'Gerente de Projetos'}
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.875rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
                  <Mail size={14} /> {user.email}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
                  <Briefcase size={14} /> {user.anos_experiencia} anos de experiência
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
                  <MapPin size={14} /> {user.localizacao}
                </div>
                {user.horario_atendimento && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
                    <Clock size={14} /> {user.horario_atendimento}
                  </div>
                )}
              </div>

              <button
                onClick={() => deleteUsuario(user.id)}
                style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1rem',
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--error)',
                  cursor: 'pointer',
                  padding: '4px',
                  borderRadius: '8px',
                  transition: 'background 0.2s'
                }}
                title="Excluir Usuário"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserListPage;
