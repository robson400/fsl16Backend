const {app, BrowserWindow} = require("electron")

// chromium
const criarJanela = ()=>{
    const janela = new BrowserWindow({
        width: 800,
        height: 600,
        autoHideMenuBar: true,
        frame: false,
        backgroundColor: "#00000000",
        // transparent: true,
        backgroundMaterial: 'acrylic',
        borderRadius: 80
    })
    janela.loadFile("index.html")
}

app.whenReady().then(criarJanela)
