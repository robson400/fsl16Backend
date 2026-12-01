import { consultar } from "./modules/monitor.js";

const monitorar = async ()=>{
    const data = await consultar()
    console.table(data.sistema)
    console.table(data.memoria)
    console.table(data.armazenamento)
}


monitorar()