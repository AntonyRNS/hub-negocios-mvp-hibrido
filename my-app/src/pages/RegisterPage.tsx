import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserPlus, Mail, User, Briefcase, MapPin, Clock, Camera } from 'lucide-react';
import { useUsers } from '../hooks/useUsers';

const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const { createUsuario } = useUsers();
  
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    idade: 18,
    profissao: 'dev',
    anos_experiencia: 0,
    localizacao: '',
    foto_url: '',
    horario_atendimento: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createUsuario(formData);
    alert('Usuário cadastrado com sucesso!');
    navigate('/usuarios');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'idade' || name === 'anos_experiencia' ? Number(value) : value
    }));
  };

  return (
    <div className="container" style={{ maxWidth: '600px', margin: '2rem auto', padding: '0 1rem' }}>
      <div className="glass-card animate-fade-in" style={{ padding: '2.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ 
            background: 'var(--primary)', 
            width: '64px', 
            height: '64px', 
            borderRadius: '16px', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            margin: '0 auto 1rem',
            boxShadow: '0 8px 16px rgba(99, 102, 241, 0.3)'
          }}>
            <UserPlus size={32} color="white" />
          </div>
          <h2 style={{ fontSize: '1.875rem', fontWeight: 700, marginBottom: '0.5rem' }}>Novo Cadastro</h2>
          <p style={{ color: 'var(--text-muted)' }}>Preencha os dados abaixo para criar sua conta no Hub.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="nome"><User size={14} style={{ marginRight: '4px' }} /> Nome Completo</label>
            <input 
              type="text" 
              id="nome" 
              name="nome" 
              required 
              placeholder="Ex: João Silva"
              value={formData.nome}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label htmlFor="email"><Mail size={14} style={{ marginRight: '4px' }} /> E-mail</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              required 
              placeholder="joao@exemplo.com"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="row">
            <div className="input-group">
              <label htmlFor="idade">Idade</label>
              <input 
                type="number" 
                id="idade" 
                name="idade" 
                min="18" 
                required 
                placeholder="00"
                value={formData.idade}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <label htmlFor="profissao"><Briefcase size={14} style={{ marginRight: '4px' }} /> Profissão</label>
              <select 
                id="profissao" 
                name="profissao"
                value={formData.profissao}
                onChange={handleChange}
              >
                <option value="dev">Desenvolvedor</option>
                <option value="designer">UI/UX Designer</option>
                <option value="analista">Analista de Dados</option>
                <option value="gerente">Gerente de Projetos</option>
              </select>
            </div>
          </div>

          <div className="row">
            <div className="input-group">
              <label htmlFor="anos_experiencia">Anos de Experiência</label>
              <input 
                type="number" 
                id="anos_experiencia" 
                name="anos_experiencia"
                value={formData.anos_experiencia}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <label htmlFor="localizacao"><MapPin size={14} style={{ marginRight: '4px' }} /> Localização</label>
              <input 
                type="text" 
                id="localizacao" 
                name="localizacao" 
                placeholder="Cidade, UF"
                value={formData.localizacao}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="foto_url"><Camera size={14} style={{ marginRight: '4px' }} /> URL da Foto</label>
            <input 
              type="url" 
              id="foto_url" 
              name="foto_url" 
              placeholder="https://exemplo.com/foto.jpg"
              value={formData.foto_url}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label htmlFor="horario_atendimento"><Clock size={14} style={{ marginRight: '4px' }} /> Horário de Atendimento</label>
            <input 
              type="text" 
              id="horario_atendimento" 
              name="horario_atendimento" 
              placeholder="Ex: 09:00 - 18:00"
              value={formData.horario_atendimento}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
            <UserPlus size={20} /> Cadastrar Usuário
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
