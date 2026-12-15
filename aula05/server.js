import http from "node:http"
import {
    cadastrarNome, 
    listarNomes,
    listarNome, 
    atualizarNome, 
    deletarNome
} from "./nomesController.js"

const PORT = 3000

const servidor = http.createServer(async (req, res) => {
    res.setHeader("Content-Type", "application/json; charset=utf-8");

    const url = new URL(req.url, `http://${req.headers.host}`)
    const rota = url.pathname

        // BUSCAR TODOS:
    if(req.method === "GET" && rota === "/nomes"){
        const nomes = await listarNomes()
        return res.end(JSON.stringify(nomes))
    }

        // BUSCAR UM DADO:
    if(req.method === "GET" && rota.startsWith("/nomes/")){
        const [,,id] = rota.split("/")

        if(!/^\d+$/.test(id)){
            res.statusCode = 400
            return res.end(JSON.stringify({
                erro: "ID Inválido."
            }))
        }
        const cliente = await listarNome(id)

        if(!cliente){
            res.statusCode = 404
            return res.end(JSON.stringify({
                erro: "Cliente não encontrado."
            }))
        }

        return res.end(JSON.stringify(cliente))
    }

        // INSERIR UM NOVO:
    if(req.method === "POST" && rota === "/nomes"){
        let body = ""

        req.on("data", chunk =>{
            body += chunk
        })

        req.on("end", async ()=>{
            const dados = JSON.parse(body)

            if(!dados.nome){
                res.statusCode = 400
                return res.end(JSON.stringify({
                    erro: "Nome Obrigatório."
                }))
            }

            const id = await cadastrarNome(dados.nome)

            res.end(JSON.stringify({
                mensagem: "Cliente cadastrado!", id
            }))
        })
    }
       // ATUALIZAR UM DADO:
    if(req.method === "PUT" && rota.startsWith("/nomes/")){

        // const id = rota.split("/")[2]
        // com desconstrução:
        const [,,id] = rota.split("/")

        if(!/^\d+$/.test(id)){
            res.statusCode = 400
            return res.end(JSON.stringify({
                erro: "ID Inválido."
            }))
        }

        let body = ""
        req.on("data", chunk =>{
            body += chunk
        })

        req.on("end", async ()=>{
            const dados = JSON.parse(body)

            if(!dados.nome){
                res.statusCode = 400
                return res.end(JSON.stringify({
                    erro: "Nome Obrigatório."
                }))
            }

            const resultado = await atualizarNome(id, dados.nome)

            if(resultado === 0){
                res.statusCode = 404
                return res.end(JSON.stringify({
                    erro: "Cliente não encontrado."
                }))
            }

            res.end(JSON.stringify({
                mensagem: "Cliente Atualizado!"
            }))
        })
    
    }
        // APAGAR UM DADO:
    if(req.method === "DELETE" && rota.startsWith("/nomes/")){
        const [,,id] = rota.split("/")

        if(!/^\d+$/.test(id)){
            res.statusCode = 400
            return res.end(JSON.stringify({
                erro: "ID Inválido."
            }))
        }

        const resultado = await deletarNome(id)

        if(resultado === 0){
            res.statusCode = 404
            res.end(JSON.stringify({
                erro: "Cliente não encontrado."
            }))
        }

        return res.end(JSON.stringify({
            mensagem: "Cliente excluido!"
        }))

    }

})

servidor.listen(PORT,()=>{
    console.log(`
        Servidor Executando...
        http://localhost:${PORT}/
    `)
})