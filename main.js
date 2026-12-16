const { app, BrowserWindow, ipcMain, Menu } = require('electron');
const path = require('path');
const repositorio = require('./repositorio');
const { validarContato } = require('./service');

// Cria a janela principal
function criarJanela() {
    const janela = new BrowserWindow({
        width: 800,
        height: 600,
        minWidth: 600,
        minHeight: 400,
        title: 'Agenda de Contatos',

        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            contextIsolation: true,
            nodeIntegration: false
        }
    });

    janela.loadFile(path.join(__dirname, 'src', 'index.html'));
}

// Cria o menu nativo
function criarMenu() {
    const modelo = [
        {
            label: 'Arquivo',
            submenu: [
                {
                    label: 'Novo contato',
                    accelerator: 'CmdOrCtrl+N',
                    click: (item, janela) => {
                        if (janela) {
                            janela.webContents.send('menu:novo-contato');
                        }
                    }
                },
                {
                    type: 'separator'
                },
                {
                    label: 'Sair',
                    accelerator: 'CmdOrCtrl+Q',
                    click: () => app.quit()
                }
            ]
        },
        {
            label: 'Editar',
            role: 'editMenu'
        }
    ];

    const menu = Menu.buildFromTemplate(modelo);
    Menu.setApplicationMenu(menu);
}

app.whenReady().then(() => {

    // Handler para listar os contatos
    ipcMain.handle('contatos:listar', () => {
        return repositorio.carregar();
    });

    // Handler para cadastrar um contato
    ipcMain.handle('contatos:cadastrar', async (evento, dados) => {
        const contatos = await repositorio.carregar();

        const resultado = validarContato(dados, contatos);

        if (!resultado.ok) {
            return resultado;
        }

        contatos.push(resultado.contato);

        await repositorio.salvar(contatos);

        return resultado;
    });

    criarMenu();
    criarJanela();
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});