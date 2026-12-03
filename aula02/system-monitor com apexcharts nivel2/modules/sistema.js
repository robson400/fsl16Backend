import os from 'node:os';
export function obterSistema() {
  return { computador: os.hostname(), sistema: os.platform(), arquitetura: os.arch(), processador: os.cpus()[0]?.model, nucleos: os.cpus().length };
}
