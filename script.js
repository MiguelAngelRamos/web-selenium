// 1. Lógica de Alertas
function triggerAlert() {
    alert("Esta es una alerta simple de JavaScript.");
}

function triggerConfirm() {
    const result = confirm("¿Deseas confirmar esta acción?");
    const display = document.getElementById('alert-result');
    display.className = '';
    display.innerText = result ? "Usuario seleccionó: Aceptar" : "Usuario seleccionó: Cancelar";
    console.log("Confirm action result: " + result);
}

function triggerPrompt() {
    const name = prompt("Por favor, ingresa tu nombre para la prueba:");
    const display = document.getElementById('alert-result');
    display.className = '';
    if (name) {
        display.innerText = "Hola, " + name;
    } else {
        display.innerText = "Usuario canceló o no ingresó texto";
    }
}

// 2. Lógica de Nueva Ventana
document.getElementById('btn-new-window').addEventListener('click', function() {
    window.open('https://www.google.com', '_blank', 'width=600,height=400');
    console.log("Nueva ventana abierta");
});

// 4. Lógica de Archivos (Upload & Download)
function mockUpload() {
    const fileInput = document.getElementById('file-upload');
    const status = document.getElementById('upload-status');
    
    if (fileInput.files.length > 0) {
        status.innerText = "Archivo subido correctamente: " + fileInput.files[0].name;
        status.className = "success";
        console.log("File uploaded: " + fileInput.files[0].name);
    } else {
        status.innerText = "Por favor selecciona un archivo primero.";
        status.className = "error";
    }
}

document.getElementById('btn-download').addEventListener('click', function() {
    const text = "Este es el contenido del archivo de prueba para Selenium.\nFecha: " + new Date();
    const blob = new Blob([text], { type: 'text/plain' });
    const anchor = document.createElement('a');
    
    anchor.download = "reporte_prueba.txt";
    anchor.href = window.URL.createObjectURL(blob);
    anchor.target = "_blank";
    anchor.style.display = "none"; // make sure it's hidden
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    console.log("Download triggered");
});

// 5. Lógica de Formulario (Parametrización)
document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;
    const status = document.getElementById('login-status');

    // Simulación simple de validación
    if (user === "admin" && pass === "12345") {
        status.innerText = "Login Exitoso. Bienvenido Admin.";
        status.className = "success";
    } else {
        status.innerText = "Credenciales inválidas. Intenta de nuevo.";
        status.className = "error";
    }
    console.log(`Login attempt - User: ${user}`);
});