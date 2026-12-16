const test = require('node:test');
const assert = require('node:assert/strict');
const { validarContato } = require('../service');

test('Deve aceitar um contato valido', () => {
    const dados = {
        nome: 'João',
        telefone: '99999-1234'
    };

    const resultado = validarContato(dados, []);

    assert.equal(resultado.ok, true);
    assert.deepEqual(resultado.contato, dados);
});

test('Deve rejeitar um contato sem nome', () => {
    const dados = {
        nome: '',
        telefone: '99999-1234'
    };

    const resultado = validarContato(dados, []);

    assert.equal(resultado.ok, false);
    assert.equal(resultado.mensagem, 'O nome é obrigatório.');
});

test('Deve rejeitar um nome contendo apenas espacos', () => {
    const dados = {
        nome: '   ',
        telefone: '99999-1234'
    };

    const resultado = validarContato(dados, []);

    assert.equal(resultado.ok, false);
});

test('Deve rejeitar um telefone duplicado', () => {
    const contatos = [
        {
            nome: 'João',
            telefone: '99999-1234'
        }
    ];

    const dados = {
        nome: 'Maria',
        telefone: '99999-1234'
    };

    const resultado = validarContato(dados, contatos);

    assert.equal(resultado.ok, false);
    assert.equal(
        resultado.mensagem,
        'Este telefone já está cadastrado.'
    );
});

test('Deve identificar telefone duplicado com formatacao diferente', () => {
    const contatos = [
        {
            nome: 'João',
            telefone: '(99) 99999-1234'
        }
    ];

    const dados = {
        nome: 'Maria',
        telefone: '99999991234'
    };

    const resultado = validarContato(dados, contatos);

    assert.equal(resultado.ok, false);
});