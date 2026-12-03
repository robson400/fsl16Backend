// Renderer: apresenta os dados recebidos do Node.js pelo Preload.
const INTERVALO_POLLING_MS = 2000;
let graficoMemoria;
let graficoArmazenamento;

function buscarElemento(idElemento) {
  return document.getElementById(idElemento);
}

function mostrarInformacoesSistema(sistema) {
  buscarElemento('pc').textContent = sistema.computador;
  buscarElemento('cpu').textContent = `${sistema.processador ?? 'Desconhecido'} · ${sistema.nucleos} threads`;
  buscarElemento('so').textContent = `${sistema.sistema} / ${sistema.arquitetura}`;
}

async function mostrarMemoria(memoria) {
  buscarElemento('ramUsada').textContent = `${memoria.usada} GiB`;
  buscarElemento('ramLivre').textContent = `${memoria.livre} GiB`;
  buscarElemento('ramTotal').textContent = `${memoria.total} GiB`;
  await graficoMemoria.updateSeries([memoria.porcentagem]);
  buscarElemento('graficoRam').setAttribute('aria-label', `Memória: ${memoria.porcentagem}% em uso`);
}

async function mostrarArmazenamento(armazenamento) {
  buscarElemento('unidade').textContent = `Unidade ${armazenamento.disco}`;
  buscarElemento('discoUsado').textContent = `${armazenamento.usada} GiB`;
  buscarElemento('discoLivre').textContent = `${armazenamento.livre} GiB`;
  buscarElemento('discoTotal').textContent = `${armazenamento.total} GiB`;
  await graficoArmazenamento.updateSeries([armazenamento.porcentagem]);
  buscarElemento('graficoDisco').setAttribute('aria-label', `Disco: ${armazenamento.porcentagem}% em uso`);
}

function mostrarErro(erro) {
  buscarElemento('conexao').dataset.estado = 'erro';
  buscarElemento('conexao').textContent = 'Falha';
  buscarElemento('status').textContent = `Dados podem estar desatualizados: ${erro.message}`;
  console.error(erro);
}

// Polling: a proxima consulta so comeca depois de terminar a atual.
async function atualizarMonitoramento() {
  try {
    const dadosComputador = await window.sistema.consultar();
    mostrarInformacoesSistema(dadosComputador.sistema);
    await Promise.all([
      mostrarMemoria(dadosComputador.memoria),
      mostrarArmazenamento(dadosComputador.armazenamento)
    ]);
    buscarElemento('conexao').dataset.estado = 'online';
    buscarElemento('conexao').textContent = 'Online';
    buscarElemento('status').textContent = `Atualizado: ${new Date().toLocaleTimeString('pt-BR')}`;
  } catch (erro) {
    mostrarErro(erro);
  } finally {
    setTimeout(atualizarMonitoramento, INTERVALO_POLLING_MS);
  }
}

// Cria os graficos apenas uma vez. Depois atualiza somente os valores.
async function iniciarMonitoramento() {
  try {
    graficoMemoria = criarGraficoCircular('graficoRam', '#2563eb', '#22d3ee');
    graficoArmazenamento = criarGraficoCircular('graficoDisco', '#7c3aed', '#c084fc');
    await Promise.all([graficoMemoria.render(), graficoArmazenamento.render()]);
    atualizarMonitoramento();
  } catch (erro) {
    mostrarErro(erro);
  }
}

iniciarMonitoramento();
