import http from "node:http"
import {
    cadastrarNome, 
    listarNomes, 
    atualizarNome, 
    deletarNome
} from "./nomesController.js"

const PORT = 3000

const servidor = http.createServer(async (req, res) => {
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    
    if(req.method === "GET" && req.url === "/nomes"){
        const nomes = await listarNomes()
        return res.end(JSON.stringify(nomes))
    }

    if(req.method === "POST" && req.url === "/nomes"){}
    
    if(req.method === "PUT" && req.url === "/nomes"){}

    if(req.method === "DELETE" && req.url === "/nomes"){}

})

servidor.listen(PORT,()=>{
    console.log(`
        Servidor Executando...
        http://localhost:${PORT}/
    `)
})