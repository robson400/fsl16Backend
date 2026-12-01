import os from "node:os"
import { parseGb } from "../utils/conversor.js"

export const obterMemoria = () => {
    const total = os.totalmem()
    const livre = os.freemem()
    const usada = total - livre

    return {
        total: parseGb(total),
        livre: parseGb(livre),
        usada: parseGb(usada),
        porcent: total ? Math.round( usada / total * 100) : 0
    }
}