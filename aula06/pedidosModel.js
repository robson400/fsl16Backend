import { banco } from "./database.js"

export async function cadastrarPedido(cliente, produto, valor) {
    const [resultado] = await banco.execute(
        "INSERT INTO pedidos(cliente, produto, valor) VALUES (?, ?, ?)",
        [cliente, produto, valor]
    )
    return resultado.insertId
}

export async function listarPedidos() {
    const [linhas] = await banco.execute(
        "SELECT * FROM pedidos ORDER BY id DESC"
    )
    return linhas
}

export async function atualizarStatus(id, status) {
    const [data] = await banco.execute(
        "UPDATE pedidos SET status = ? WHERE id = ?",
        [status, id]
    )
    return data.affectedRows
}

export async function excluirPedido(id) {
    const [data] =  await banco.execute(
        "DELETE FROM pedidos WHERE id = ?",
        [id]
    )
    return data.affectedRows
}