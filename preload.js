const { contextBridge, ipcRenderer } = require('electron');

// Expõe as funções que a interface pode utilizar
contextBridge.exposeInMainWorld('api', {
    listar: () => ipcRenderer.invoke('contatos:listar'),

    cadastrar: (dados) => ipcRenderer.invoke('contatos:cadastrar', dados),

    aoNovoContato: (callback) => {
        ipcRenderer.on('menu:novo-contato', () => callback());
    }
});