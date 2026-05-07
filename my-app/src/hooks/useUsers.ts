import { useState, useEffect } from 'react';

export interface UserData {
  id: number;
  nome: string;
  email: string;
  idade: number;
  profissao: string;
  anos_experiencia: number;
  foto_url?: string;
  localizacao: string;
  horario_atendimento?: string;
}

export const useUsers = () => {
  const [usuarios, setUsuarios] = useState<UserData[]>(() => {
    const saved = localStorage.getItem('hub_usuarios');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('hub_usuarios', JSON.stringify(usuarios));
  }, [usuarios]);

  const createUsuario = (dados: Omit<UserData, 'id'>) => {
    const novoUsuario: UserData = {
      ...dados,
      id: Date.now(), // Usando timestamp para ID único simples
    };
    setUsuarios(prev => [...prev, novoUsuario]);
    return novoUsuario;
  };

  const updateUsuario = (id: number, novosDados: Partial<UserData>) => {
    setUsuarios(prev => prev.map(u => u.id === id ? { ...u, ...novosDados } : u));
  };

  const deleteUsuario = (id: number) => {
    setUsuarios(prev => prev.filter(u => u.id !== id));
    return true;
  };

  const getUsuarioById = (id: number) => {
    return usuarios.find(u => u.id === id) || null;
  };

  return {
    usuarios,
    createUsuario,
    updateUsuario,
    deleteUsuario,
    getUsuarioById,
  };
};
