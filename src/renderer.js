const formulario = document.getElementById('form-contato');
const campoNome = document.getElementById('campo-nome');
const campoTelefone = document.getElementById('campo-telefone');
const listaContatos = document.getElementById('lista-contatos');
const listaVazia = document.getElementById('lista-vazia');
const mensagem = document.getElementById('mensagem');
const botaoAdicionar = formulario.querySelector('button');

// Exibe mensagens de sucesso ou erro
function mostrarMensagem(texto, tipo) {
    mensagem.textContent = texto;
    mensagem.className = tipo;
}

// Monta a tabela de contatos
function renderizarContatos(contatos) {
    listaContatos.replaceChildren();

    listaVazia.hidden = contatos.length > 0;

    for (const contato of contatos) {
        const linha = document.createElement('tr');

        const nome = document.createElement('td');
        nome.textContent = contato.nome;

        const telefone = document.createElement('td');
        telefone.textContent = contato.telefone;

        linha.appendChild(nome);
        linha.appendChild(telefone);

        listaContatos.appendChild(linha);
    }
}

// Busca os contatos cadastrados
async function carregarContatos() {
    try {
        const contatos = await window.api.listar();
        renderizarContatos(contatos);
    } catch (erro) {
        mostrarMensagem('Não foi possível carregar os contatos.', 'erro');
    }
}

// Envia os dados do formulário
async function cadastrarContato(evento) {
    evento.preventDefault();

    const dados = {
        nome: campoNome.value,
        telefone: campoTelefone.value
    };

    botaoAdicionar.disabled = true;

    try {
        const resultado = await window.api.cadastrar(dados);

        if (!resultado.ok) {
            mostrarMensagem(resultado.mensagem, 'erro');
            return;
        }

        formulario.reset();
        campoNome.focus();

        mostrarMensagem('Contato adicionado com sucesso.', 'sucesso');

        await carregarContatos();

    } catch (erro) {
        mostrarMensagem('Não foi possível cadastrar o contato.', 'erro');
    } finally {
        botaoAdicionar.disabled = false;
    }
}

// Posiciona o cursor no campo de nome
function novoContato() {
    campoNome.focus();
}

formulario.addEventListener('submit', cadastrarContato);

window.api.aoNovoContato(novoContato);

carregarContatos();