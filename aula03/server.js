import http from "node:http"
import fs from "node:fs"

const PORT = 3000

const servidor = http.createServer((req, res)=>{
    if(req.method === "GET" && req.url === "/"){
        const dados = fs.readFileSync("dados.json", "utf8")

        return res.end(dados)
    }

    if(req.method === "POST" && req.url === "/"){
        let body = ""

        req.on("data", (chunk)=>{
            body += chunk
        })

        req.on("end", ()=>{
            const novoDado = JSON.parse(body)
            const dados = JSON.parse(
                fs.readFileSync("dados.json", "utf8")
            )
                
            dados.push(novoDado)
            
            fs.writeFileSync(
                "dados.json",
                JSON.stringify(dados)
            )

            res.statusCode = 201
            res.end(JSON.stringify(
                {
                    mensagem: "Cadastro realizado!"
                }
            ))

        })
    }

})

servidor.listen(PORT,()=>{
    console.log(`
        Servidor Executando...
        http://localhost:${PORT}/
    `)
})