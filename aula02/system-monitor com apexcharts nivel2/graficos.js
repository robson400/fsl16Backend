// A biblioteca ApexCharts cria o SVG e cuida das animacoes.
// As chaves das opcoes sao em ingles porque fazem parte da API da biblioteca.
function criarGraficoCircular(idElemento, corPrincipal, corFinal) {
  const elementoGrafico = document.getElementById(idElemento);
  const opcoesGrafico = {
    chart: {
      type: 'radialBar',
      height: 240,
      toolbar: { show: false },
      animations: { enabled: !window.matchMedia('(prefers-reduced-motion: reduce)').matches, speed: 500 }
    },
    series: [0],
    labels: ['Em uso'],
    colors: [corPrincipal],
    stroke: { lineCap: 'round' },
    fill: {
      type: 'gradient',
      gradient: { gradientToColors: [corFinal], stops: [0, 100] }
    },
    plotOptions: {
      radialBar: {
        hollow: { size: '70%' },
        track: { background: '#2b394d', strokeWidth: '100%' },
        dataLabels: {
          name: { color: '#a0afc3', fontSize: '12px', offsetY: 22 },
          value: {
            color: '#eff5ff', fontSize: '32px', fontWeight: 700, offsetY: -12,
            formatter: (porcentagem) => `${Math.round(porcentagem)}%`
          }
        }
      }
    },
    tooltip: { enabled: false }
  };
  return new window.ApexCharts(elementoGrafico, opcoesGrafico);
}
