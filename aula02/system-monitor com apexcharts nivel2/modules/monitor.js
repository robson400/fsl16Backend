import { obterSistema } from './sistema.js';
import { obterMemoria } from './memoria.js';
import { obterArmazenamento } from './armazenamento.js';
export async function consultar() {
  return { sistema: obterSistema(), memoria: obterMemoria(), armazenamento: await obterArmazenamento() };
}
