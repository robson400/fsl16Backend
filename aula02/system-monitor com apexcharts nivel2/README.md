# Encontro 06 — System Monitor

Projeto Electron com JavaScript puro, ES Modules e preload CommonJS. Não utiliza React nem servidor HTTP. A interface usa HTML, CSS e ApexCharts.

## Executar

Recomendado: Node.js 22.12 ou superior compatível com as dependências.

```sh
npm install
npm start
```

Internet necessária para instalar as dependências; depois funciona offline.

## Organização

- `main.js`: janela, ciclo de vida e handler IPC.
- `preload.cjs`: expõe `window.sistema.consultar()` com isolamento de contexto.
- `index.html`: estrutura e recipientes dos gráficos.
- `style.css`: tema escuro e layout responsivo.
- `graficos.js`: função reutilizável para criar gráficos radialBar.
- `renderer.js`: atualiza interface e realiza polling a cada 2 segundos após a consulta anterior.
- `modules/sistema.js`: hostname, plataforma, arquitetura, processador e CPUs lógicas.
- `modules/memoria.js`: memória física total, livre e usada.
- `modules/armazenamento.js`: espaço da unidade que contém a pasta do usuário; disponível segundo statfs.
- `modules/monitor.js`: agrega as três consultas.
- `utils/conversor.js`: conversão de bytes para GiB.
- `01-primeiros-passos.js`, `index.js` e `relatorio.js`: exemplos originais de terminal e relatório.

## Exercícios

1. Execute `node 01-primeiros-passos.js`.
2. Execute `node index.js` para monitorar no terminal (Ctrl+C para parar).
3. Execute `node relatorio.js` para gerar relatorio.json.
4. Execute `npm start` e observe a atualização dos anéis.
5. Abra outros aplicativos e compare os valores de memória.

ApexCharts cria os gráficos radialBar. A função updateSeries([porcentagem]) atualiza os valores sem recriar os gráficos. O polling usa IPC, não HTTP. O valor de memória livre é o informado por os.freemem(); pode diferir de outros monitores. O disco representa a unidade da pasta do usuário, não todos os discos.

Em caso de erro, a interface sinaliza que a última leitura pode estar desatualizada.

## Dependências e segurança

ApexCharts 8.9.1 é carregado localmente pelo npm, sem CDN. A biblioteca injeta estilos, por isso a CSP permite estilos inline, mas scripts continuam restritos à origem local. Verifique os termos de licença em https://apexcharts.com/license/ antes de distribuir ou usar comercialmente. O package-lock.json será atualizado pelo npm install (não foi possível consultar o registro npm no ambiente de edição).
