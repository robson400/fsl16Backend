
import { readFile } from "node:fs/promises";

import {
    cadastrarPedido,
    listarPedidos,
    atualizarStatus,
    excluirPedido
} from "./pedidosModel.js";

const STATUS_PERMITIDOS = ["Pendente", "Entregue"];
const TAMANHO_MAX_BODY = 8192;

// Escapar caracteres HTML
function escaparHtml(valor) {
    const caracteres = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    };

    return String(valor).replace(/[&<>"']/g, caractere => caracteres[caractere]);
}

// Responder requisição HTTP
function responder(res, status, texto, tipo = "text/plain") {
    res.writeHead(status, {
        "Content-Type": `${tipo}; charset=utf-8`
    });

    res.end(texto);
}

// Criar linhas da tabela
function criarLinhasPedido(pedido) {
    const id = Number(pedido.id);
    const cliente = escaparHtml(pedido.cliente);
    const produto = escaparHtml(pedido.produto);
    const valor = escaparHtml(pedido.valor);
    const status = escaparHtml(pedido.status);

    return `
        <tr>
            <td>${id}</td>
            <td>${cliente}</td>
            <td>${produto}</td>
            <td>R$ ${valor}</td>
            <td>${status}</td>
            <td>
                <form method="POST" action="/status">
                    <input type="hidden" name="id" value="${id}">

                    <select name="status">
                        <option value="Pendente">Pendente</option>
                        <option value="Entregue">Entregue</option>
                    </select>

                    <button type="submit">Alterar</button>
                </form>

                <form method="POST" action="/excluir">
                    <input type="hidden" name="id" value="${id}">
                    <button type="submit">Excluir</button>
                </form>
            </td>
        </tr>
    `;
}

// Controller: Página inicial
export async function mostrarPaginaInicial(req, res) {
    const arquivo = new URL("./index.html", import.meta.url);

    const html = await readFile(arquivo, "utf-8");

    const pedidos = await listarPedidos();

    console.log("Pedidos encontrados:", pedidos);

    const linhas = pedidos.map(criarLinhasPedido).join("");

    const pagina = html.replace(
        "<!--PEDIDOS-->",
        () => linhas
    );

    responder(res, 200, pagina, "text/html");
}

// Ler formulário
async function lerFormulario(req, res) {
    const tipo = req.headers["content-type"];

    if (!tipo?.startsWith("application/x-www-form-urlencoded")) {
        responder(res, 415, "Formato inválido");
        return null;
    }

    let body = "";

    for await (const parte of req) {
        body += parte;

        if (Buffer.byteLength(body, "utf8") > TAMANHO_MAX_BODY) {
            responder(res, 413, "Dados muito grandes");
            req.destroy();
            return null;
        }
    }

    return new URLSearchParams(body);
}

// Validar ID
function pegarIdValido(dados) {
    const id = Number(dados.get("id"));

    if (!Number.isSafeInteger(id) || id < 1) {
        return null;
    }

    return id;
}

// Redirecionar para página inicial
function redirecionar(res) {
    res.writeHead(303, {
        Location: "/"
    });

    res.end();
}

// Controller: Cadastrar pedido
export async function criarPedido(req, res) {
    const dados = await lerFormulario(req, res);

    if (!dados) return;

    const cliente = dados.get("cliente")?.trim();
    const produto = dados.get("produto")?.trim();
    const valor = dados.get("valor") || "";

    const valido =
        cliente &&
        cliente.length <= 100 &&
        produto &&
        produto.length <= 100 &&
        /^\d{1,8}(\.\d{1,2})?$/.test(valor) &&
        Number(valor) > 0;

    if (!valido) {
        responder(res, 400, "Dados inválidos");
        return;
    }

    await cadastrarPedido(cliente, produto, valor);

    redirecionar(res);
}

// Controller: Atualizar status
export async function alterarStatus(req, res) {
    const dados = await lerFormulario(req, res);

    if (!dados) return;

    const id = pegarIdValido(dados);
    const status = dados.get("status");

    if (id === null) {
        responder(res, 400, "ID inválido");
        return;
    }

    if (!STATUS_PERMITIDOS.includes(status)) {
        responder(res, 400, "Status inválido");
        return;
    }

    const resultado = await atualizarStatus(id, status);

    if (resultado === 0) {
        responder(res, 404, "Pedido não encontrado ou sem alteração");
        return;
    }

    redirecionar(res);
}

// Controller: Excluir pedido
export async function removerPedido(req, res) {
    const dados = await lerFormulario(req, res);

    if (!dados) return;

    const id = pegarIdValido(dados);

    if (id === null) {
        responder(res, 400, "ID inválido");
        return;
    }

    const resultado = await excluirPedido(id);

    if (resultado === 0) {
        responder(res, 404, "Pedido não encontrado");
        return;
    }

    redirecionar(res);
}
