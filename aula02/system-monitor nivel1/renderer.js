const $ = (e) => document.getElementById(e)

const atualizar = async ()=>{
    try {
        const dados = await window.sistema.consultar()
        $("pc").textContent = `${dados.sistema.computador} | ${dados.sistema.processador}`
        $("ram").textContent = `${dados.memoria.porcent}% | ${dados.memoria.usada} / ${dados.memoria.total}GB`
        $("disco").textContent = `${dados.armazenamento.disco} | ${dados.armazenamento.porcent}% | ${dados.armazenamento.usada} / ${dados.armazenamento.total}GB`
        $("barraRam").value = dados.memoria.porcent
        $("barraDisco").value = dados.disco.porcent
        $("status").textContent = `Atualizado: ${new Date().toLocaleTimeString()}`
    } catch (error) {
        $("status").textContent = `Erro: ${error.message}`      
    }

    setTimeout(atualizar, 2000)
}
atualizar()