import { consultar } from './modules/monitor.js';
async function monitorar() {
  try {
    const dados = await consultar();
    console.clear();
    console.table(dados.sistema);
    console.table(dados.memoria);
    console.table(dados.armazenamento);
  } catch (erro) { console.error(erro.message); }
  setTimeout(monitorar, 2000);
}
monitorar();
