const { app } = require('electron');
const fs = require('fs/promises');
const path = require('path');

// Define o caminho do arquivo JSON
function caminhoArquivo() {
    return path.join(app.getPath('userData'), 'contatos.json');
}

// Carrega os contatos salvos
async function carregar() {
    try {
        const conteudo = await fs.readFile(caminhoArquivo(), 'utf-8');
        return JSON.parse(conteudo);
    } catch (erro) {
        if (erro.code === 'ENOENT') {
            return [];
        }

        throw erro;
    }
}

// Salva a lista de contatos
async function salvar(contatos) {
    const conteudo = JSON.stringify(contatos, null, 2);
    await fs.writeFile(caminhoArquivo(), conteudo, 'utf-8');
}

module.exports = { carregar, salvar };