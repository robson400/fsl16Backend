import os from 'node:os';
import { gib } from '../utils/conversor.js';
export function obterMemoria() {
  const total = os.totalmem();
  const livre = os.freemem();
  const usada = total - livre;
  return { total: gib(total), livre: gib(livre), usada: gib(usada), porcentagem: Math.round(usada / total * 100) };
}
