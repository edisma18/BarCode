const html5QrCode = new Html5Qrcode("reader");
const resultElement = document.getElementById('result');
const restartBtn = document.getElementById('restart-btn');

const config = { fps: 10, qrbox: { width: 250, height: 150 } };

const onScanSuccess = (decodedText, decodedResult) => {
    // Detener la cámara tras un escaneo exitoso
    html5QrCode.stop().then(() => {
        resultElement.innerHTML = `
            <span style="color: green;">¡Código detectado!</span><br>
            <strong>${decodedText}</strong>
        `;
        restartBtn.style.display = 'inline-block';
    });
};

// Iniciar escaneo con la cámara trasera
const startScanner = () => {
    restartBtn.style.display = 'none';
    resultElement.innerText = "Buscando código...";
    
    html5QrCode.start(
        { facingMode: "environment" }, // Prioriza cámara trasera
        config,
        onScanSuccess
    ).catch(err => {
        resultElement.innerText = "Error: Asegúrate de dar permisos de cámara.";
        console.error(err);
    });
};

restartBtn.addEventListener('click', startScanner);

// Arrancar al cargar la página
startScanner();