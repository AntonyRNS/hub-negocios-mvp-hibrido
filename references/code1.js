class Usuario {
    usuarios = [];
    id = 0;
    createUsuario(dados) {
        const novoUsuario = {
            id: this.id++,
            nome: dados.nome,
            email: dados.email,
            idade: dados.idade,
            anos_experiencia: dados.anos_experiencia,
            foto_url: dados.foto_url,
            localizacao: dados.local_izacao,
            horario_atendimento: dados.horario_atendimento,

        }
        this.usuarios.push(novoUsuario);
        this.toString(novoUsuario)
        return novoUsuario;

    }
    getAllUsuarios() {
        return this.usuarios;
    }


    getUsuarioById(id) {
        const usuario = this.usuarios.find(u => u.id === parseInt(id));
        return usuario || null;
    }
    updateUsuario(id, novosDados) {
        const index = this.usuarios.findIndex(u => u.id === parseInt(id));
        if (index === -1) return null;

        this.usuarios[index] = { ...this.usuarios[index], ...novosDados, id: parseInt(id) };
        return this.usuarios[index];
    }

    deleteUsuario(id) {
        const index = this.usuarios.findIndex(u => u.id === parseInt(id));
        if (index !== -1) {
            this.usuarios.splice(index, 1);
            return true;
        }
        return false;
    }
    toString(usuario) {
        if (!usuario) return "Usuário não encontrado.";

        return `
---------- PERFIL DO USUÁRIO ----------
ID:      ${usuario.id}
Nome:    ${usuario.nome}
E-mail:  ${usuario.email}
Idade:   ${usuario.idade} anos
Exp.:    ${usuario.anos_experiencia} anos
Local:   ${usuario.localizacao}
Horário: ${usuario.horario_atendimento}
---------------------------------------`;
    }
}