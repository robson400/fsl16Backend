import { writeFile } from 'node:fs/promises';
import { consultar } from './modules/monitor.js';
await writeFile('relatorio.json', JSON.stringify(await consultar(), null, 2));
console.log('Relatório salvo');
