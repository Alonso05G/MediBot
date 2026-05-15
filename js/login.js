function login() {

    let correo = document.getElementById("correo").value;
    let password = document.getElementById("password").value;
    let mensaje = document.getElementById("mensaje");

    let data = new FormData();
    data.append("correo", correo);
    data.append("password", password);

    fetch("/MediBot/login.php", { 
        method: "POST",
        body: data
    })
    .then(res => res.json())
    .then(res => {

        if(res.status === "ok"){
            
            alert("BIENVENIDO " + res.nombre);

            window.location.href = res.redirect;

        } else {
            mensaje.innerText = res.message || "Credenciales incorrectas";
            mensaje.style.color = "red";
        }

    })
    .catch(() => {
        mensaje.innerText = "Error de conexión";
        mensaje.style.color = "red";
    });
}

function mostrarIcono() {
    let input = document.getElementById("password");
    let icono = document.getElementById("icono");

    if(input.value.length > 0){
        icono.style.display = "block";
    } else {
        icono.style.display = "none";
    }
}

function togglePassword() {

    let input = document.getElementById("password");
    let icono = document.getElementById("icono");

    if(input.type === "password"){
        input.type = "text";
        icono.innerText = "🙈";
    } else {
        input.type = "password";
        icono.innerText = "👁️";
    }
}