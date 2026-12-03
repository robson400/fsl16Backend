import { parseGb } from "../utils/conversor.js"
import { statfs } from "node:fs/promises"
import path from "node:path"
import os from "node:os"

export const obterArmazenamento = async () => {
    const disco = path.parse(os.homedir()).root
    const dados = await statfs(disco)
    const total = dados.blocks * dados.bsize
    const livre = dados.bavail * dados.bsize
    const usada = total - livre

    return {
        disco,
        total: parseGb(total),
        livre: parseGb(livre),
        usada: parseGb(usada),
        porcent: total ? Math.round(usada / total*100) : 0
    }
}