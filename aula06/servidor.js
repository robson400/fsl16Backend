import "dotenv/config"
import http from "node:http"

import {
    mostrarPaginaInicial,
    criarPedido,
    alterarStatus,
    removerPedido
} from "./pedidosController.js"

const PORTA = process.env.PORTA
const HOST = process.env.DB_HOST

const servidor = http.createServer(async(req, res)=>{
    try {
        // GET
        if(req.method == "GET" && req.url === "/"){
            await mostrarPaginaInicial(req, res)
            return
        }
        // POST:Cadastrar Pedido
        if(req.method == "POST" && req.url === "/pedidos"){
            await criarPedido(req, res)
            return
        }
        // POST: Atualizar Status
        if(req.method == "POST" && req.url === "/status"){
            await alterarStatus(req, res)
            return
        }
        // POST: Excluir Pedido
        if(req.method == "POST" && req.url === "/excluir"){
            await removerPedido(req, res)
            return
        }

        // Rota Inexistente
        res.writeHead(404, {
            "Content-Type": "text/plain; charset=utf-8"
        })
        res.end("Página não encontrada")

    } catch (error) {
        console.error("Erro no servidor", error)
    }
})

// Iniciar servidor
servidor.listen(PORTA, HOST, ()=>{
    console.log(`Servidor iniciado em http://${HOST}:${PORTA}`)
})