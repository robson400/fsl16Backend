import { statfs } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { gib } from '../utils/conversor.js';
export async function obterArmazenamento() {
  const disco = path.parse(os.homedir()).root;
  const dados = await statfs(disco);
  const total = dados.blocks * dados.bsize;
  const livre = dados.bavail * dados.bsize;
  const usada = total - livre;
  return { disco, total: gib(total), livre: gib(livre), usada: gib(usada), porcentagem: total ? Math.round(usada / total * 100) : 0 };
}
