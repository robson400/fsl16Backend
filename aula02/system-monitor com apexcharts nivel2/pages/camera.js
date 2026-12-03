const videoCamera = document.getElementById("videoCamera");

const botaoLigar = document.getElementById("botaoLigar");

const botaoDesligar = document.getElementById("botaoDesligar");

const statusCamera = document.getElementById("statusCamera");

let transmissaoCamera = null;

async function ligarCamera() {

    if (transmissaoCamera) return;

    botaoLigar.disabled = true;

    try {

        transmissaoCamera = await navigator.mediaDevices.getUserMedia({
            video: true,
            audio: false
        });

        videoCamera.srcObject = transmissaoCamera;

        statusCamera.textContent = "Câmera ligada";

    } catch (erro) {

        statusCamera.textContent = "Erro ao acessar a câmera";

        console.error(erro);

    } finally {

        botaoLigar.disabled = false;

    }

}

function desligarCamera() {

    if (!transmissaoCamera) return;

    const canaisDeVideo = transmissaoCamera.getTracks();

    canaisDeVideo.forEach(canal => {
        canal.stop();
    });

    transmissaoCamera = null;

    videoCamera.srcObject = null;

    statusCamera.textContent = "Câmera desligada";

}

botaoLigar.addEventListener("click", ligarCamera);

botaoDesligar.addEventListener("click", desligarCamera);

window.addEventListener("pagehide", desligarCamera);