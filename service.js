// Valida as regras de negócio do cadastro
function validarContato(dados, contatos) {
    const nome = dados.nome.trim();
    const telefone = dados.telefone.trim();

    if (!nome) {
        return {
            ok: false,
            mensagem: 'O nome é obrigatório.'
        };
    }

    const telefoneDuplicado = contatos.some(
        contato => contato.telefone === telefone
    );

    if (telefoneDuplicado) {
        return {
            ok: false,
            mensagem: 'Este telefone já está cadastrado.'
        };
    }

    return {
        ok: true,
        contato: {
            nome,
            telefone
        }
    };
}

module.exports = { validarContato };