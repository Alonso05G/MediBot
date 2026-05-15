async function enviarMensaje(){

    let input = document.getElementById("input");
    let mensaje = input.value.trim();

    if(!mensaje) return;

    agregarMensaje(mensaje, "user");

    input.value = "";

    let escribiendo = agregarMensaje("Escribiendo...", "bot");

    try{

        let form = new FormData();
        form.append("mensaje", mensaje);

        const res = await fetch("api/chat_api.php", {
            method: "POST",
            body: form
        });

        const data = await res.json();

        escribiendo.innerText = data.respuesta;

    }catch(e){
        escribiendo.innerText = "Error conexión";
    }
}

function agregarMensaje(texto, tipo){

    let chat = document.getElementById("chatBox");

    let div = document.createElement("div");
    div.className = "mensaje " + tipo;

    div.innerText = texto;

    chat.appendChild(div);

    chat.scrollTop = chat.scrollHeight;

    return div;
}


document.getElementById("input").addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        enviarMensaje();
    }
});

let rating = 0;

function abrirFeedback(){
    document.getElementById("modalFeedback").classList.add("active");
}

function setRating(num){
    rating = num;

    const stars = document.querySelectorAll(".stars span");

    stars.forEach((s,i)=>{
        s.classList.toggle("active", i < num);
    });
}


async function enviarFeedback(){

    const comentario = document.getElementById("comentario").value;

    if(rating === 0){
        alert("Selecciona una puntuación");
        return;
    }

    document.getElementById("feedbackMsg").innerText = "Guardando...";

    await fetch("guardar_feedback.php",{
        method:"POST",
        headers:{
            "Content-Type":"application/x-www-form-urlencoded"
        },
        body:`rating=${rating}&comentario=${encodeURIComponent(comentario)}`
    });

    document.getElementById("feedbackMsg").innerText = "Gracias por tu puntuación ❤️";

    setTimeout(()=>{
        window.location.href = "home.html";
    },1500);
}


function cerrarSesion(){
    document.getElementById("feedbackMsg").innerText = "Cerrando sesión...";

    setTimeout(()=>{
        window.location.href = "home.html";
    },1000);
}

function cerrarModalFeedback(){
    document.getElementById("modalFeedback").classList.remove("active");
}


document.querySelectorAll(".chat-input button, .btn-logout").forEach(btn=>{

    btn.addEventListener("click", function(e){

        const circle = document.createElement("span");
        circle.classList.add("ripple");

        const rect = btn.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);

        circle.style.width = circle.style.height = size + "px";
        circle.style.left = (e.clientX - rect.left - size/2) + "px";
        circle.style.top = (e.clientY - rect.top - size/2) + "px";

        btn.appendChild(circle);

        setTimeout(()=> circle.remove(), 600);
    });

});