// Server http
import http from "node:http"
import os from "node:os"

const servidor = http.createServer((req, res)=>{
    // console.log("Informações:",req.method, req.url)
    
    // Criação de Rotas:
    if(req.method === "GET" && req.url === "/"){
        res.writeHead(200, {
            "content-type": "text/plain; charset=utf-8" 
        })
        return res.end("Bem vindo ao Servidor")
    }

    if(req.method === "GET" && req.url === "/sistema"){
        const dados = {
            sistema: os.platform(),
            arquitetura: os.arch(),
            memoriaLivreMB: Math.round(os.freemem() / 1024 / 1024),
            processadores: os.cpus().length
        }

        res.writeHead(200, {
            "content-type": "application/json; charset=utf-8"
        })

        return res.end(JSON.stringify(dados))
    }

})

servidor.listen(3000, ()=>{
    console.log("Serviço online!")
})