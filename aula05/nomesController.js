import mysql from "mysql2/promise"

const banco = mysql.createPool({
    host: "localhost",
    port: "3306",
    user: "root",
    password: "1234",
    database: "restaurante"
})

export const cadastrarNome = async (nome) => {
    const [data] = await banco.execute(
        "INSERT INTO clientes(nome) VALUES (?)"
        ,[nome]
    )
    return data.insertId
}

export const listarNomes = async ()=>{
    // Ele retorna uma lista com duas posicoes [valores, colunas]
    const [linhas] = await banco.execute(
        "SELECT * FROM clientes"
    )

    return linhas
}

export const listarNome = async (id)=>{
    // Ele retorna uma lista com duas posicoes [valores, colunas]
    const [linhas] = await banco.execute(
        "SELECT * FROM clientes WHERE id = ?",[id]
    )

    return linhas[0]
}


export const atualizarNome = async (id, novoNome) => {
    const [data] = await banco.execute(
        "UPDATE clientes SET nome = ? WHERE id = ?"
        ,[novoNome, id]
    )
    return data.affectedRows
}

export const deletarNome = async (id) =>{
    const [data] = await banco.execute(
        "DELETE FROM clientes WHERE id = ?"
        ,[id]
    )
    return data.affectedRows
}

// Testando Execução:
// const nome = await cadastrarNome("Joao")
// const nomeAtt = await atualizarNome(2, "Heder")

// const nomeDeletado = await deletarNome(3)
// if(nomeDeletado <= 0){
//     console.log("ID incorreto.")
// }

// const nomes = await listarNomes()
// console.table(nomes)