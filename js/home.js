const modal = document.getElementById("authModal");
const loginBtn = document.querySelector(".login-btn");
const closeBtn = document.querySelector(".close");

const loginBox = document.querySelector(".login");
const registerBox = document.querySelector(".register");

const toRegister = document.querySelector(".to-register");
const toLogin = document.querySelector(".to-login");


loginBtn.addEventListener("click", () => {
    modal.classList.add("active");
});


closeBtn.addEventListener("click", () => {
    modal.classList.remove("active");
    resetModal();
});


toRegister.addEventListener("click", () => {
    loginBox.classList.remove("active");
    registerBox.classList.add("active");

    document.querySelector(".auth-box").classList.remove("error", "success");
    document.querySelectorAll(".msg").forEach(m => m.textContent = "");
});


toLogin.addEventListener("click", () => {
    registerBox.classList.remove("active");
    loginBox.classList.add("active");

    document.querySelector(".auth-box").classList.remove("error", "success");
    document.querySelectorAll(".msg").forEach(m => m.textContent = "");
});

function resetModal(){
    loginBox.classList.add("active");
    registerBox.classList.remove("active");

    document.querySelectorAll(".msg").forEach(m => m.textContent = "");
    document.querySelector(".auth-box").classList.remove("error", "success");
}

function activarError(input = null){

    const box = document.querySelector(".auth-box");

    box.classList.remove("error");

    void box.offsetWidth;

    box.classList.add("error");

    if(input){
        input.classList.remove("input-error");
        void input.offsetWidth;
        input.classList.add("input-error");

        setTimeout(()=>{
            input.classList.remove("input-error");
        },600);
    }

    setTimeout(()=>{
        box.classList.remove("error");
    },500);
}


const loader = document.getElementById("loader");

document.getElementById("loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const box = document.querySelector(".auth-box");
    const msg = e.target.querySelector(".msg");

    loader.classList.add("active");

    const data = new FormData(e.target);

    try {
        const res = await fetch("login.php", {
            method: "POST",
            body: data
        });

        const result = await res.json();

        setTimeout(() => {

            loader.classList.remove("active");

            if (result.status === "ok") {

                msg.style.color = "green";
                msg.textContent = "Acceso correcto ✔";

                box.style.transition = "0.4s ease";
                box.style.transform = "scale(1.15)";
                box.style.opacity = "0.6";

                setTimeout(() => {
                    box.style.transform = "scale(0.3)";
                    box.style.opacity = "0";
                }, 500);

                setTimeout(() => {
                    window.location.href = result.redirect;
                }, 900);

            } else {

                box.classList.add("error");
                msg.style.color = "red";
                msg.textContent = result.message;
            }

        }, 800);

    } catch (err) {
        loader.classList.remove("active");
        msg.style.color = "red";
        msg.textContent = "Error de conexión";
    }
});


document.getElementById("registerForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const box = document.querySelector(".auth-box");
    const msg = e.target.querySelector(".msg");

    const data = new FormData(e.target);

    try {
        const res = await fetch("register.php", {
            method: "POST",
            body: data
        });

        const result = await res.json();

        if (result.status === "ok") {

            box.classList.remove("error");
            box.classList.add("success");

            msg.style.color = "green";
            msg.textContent = "Cuenta creada correctamente ✔";

            box.style.transform = "scale(1.05)";
            setTimeout(() => {
                box.style.transform = "scale(1)";
            }, 300);

            setTimeout(() => {
                registerBox.classList.remove("active");
                loginBox.classList.add("active");

                box.classList.remove("success");
                msg.textContent = "";
            }, 1200);

        } else {

            box.classList.add("error");
            msg.style.color = "red";
            msg.textContent = result.message || "Error al registrar";
        }

    } catch (err) {
        console.log(err);
        msg.style.color = "red";
        msg.textContent = "Error de servidor";
    }
});


const bubble = document.querySelector(".bubble");

if(bubble){
    const mensajes = [
        "¿En qué puedo ayudarte?",
        "Consulta tus síntomas 🩺",
        "IA médica activa 🤖",
        "Tu salud es prioridad 💙"
    ];

    let i = 0;

    setInterval(()=>{
        i = (i + 1) % mensajes.length;
        bubble.innerHTML = mensajes[i];
    },3000);
}


const fadeSections = document.querySelectorAll(".fade");

window.addEventListener("scroll", () => {
    fadeSections.forEach(sec => {
        const top = sec.getBoundingClientRect().top;

        if(top < window.innerHeight - 100){
            sec.classList.add("visible");
        }
    });
});


const sections = document.querySelectorAll("section");
const links = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(sec => {
        const top = sec.offsetTop - 120;

        if(window.scrollY >= top){
            current = sec.getAttribute("id");
        }
    });

    links.forEach(a => {
        a.classList.remove("active");

        if(a.getAttribute("href") === "#" + current){
            a.classList.add("active");
        }
    });
});

links.forEach(link => {
    link.addEventListener("click", function(){
        links.forEach(l => l.classList.remove("active"));
        this.classList.add("active");
    });
});


const header = document.querySelector(".header");

window.addEventListener("scroll", () => {
    if(window.scrollY > 50){
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});


document.querySelectorAll(".open-login").forEach(btn=>{
    btn.addEventListener("click", ()=>{
        modal.classList.add("active");
    });
});


document.querySelectorAll(".password-container").forEach(container => {
    const input = container.querySelector(".pass-input");
    const eye = container.querySelector(".eye-icon");

    input.addEventListener("input", () => {
        if (input.value.length > 0) {
            eye.style.display = "block";
        } else {
            eye.style.display = "none";
            input.type = "password";
            eye.textContent = "👁️";
        }
    });

    eye.addEventListener("click", () => {
        if (input.type === "password") {
            input.type = "text";
            eye.textContent = "🙈";
        } else {
            input.type = "password";
            eye.textContent = "👁️";
        }
    });
});


const emailInput = document.querySelector('input[name="correo"]');

if(emailInput){
    emailInput.addEventListener("input", () => {

        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(regex.test(emailInput.value)){
            emailInput.style.border = "2px solid #00c853";
        } else {
            emailInput.style.border = "2px solid #ff5252";
        }

    });
}


document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("contactForm");

    if(!form) return;

    form.celular.addEventListener("input", () => {
        form.celular.value = form.celular.value.replace(/\D/g, '');
    });

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const nombre = form.nombre.value.trim();
        const correo = form.correo.value.trim();
        const celular = form.celular.value.trim();
        const mensaje = form.mensaje.value.trim();

        const msg = document.getElementById("contactMsg");

        msg.textContent = "";
        msg.style.opacity = "1";

        if(!nombre || !correo || !celular || !mensaje){

            mostrarMensaje("⚠ Todos los campos son obligatorios", "red");
            return;
        }

        const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(!regexCorreo.test(correo)){

            mostrarMensaje("❌ Correo electrónico inválido", "red");
            return;
        }

        const regexCelular = /^[0-9]{9}$/;

        if(!regexCelular.test(celular)){

            mostrarMensaje("❌ El celular debe tener 9 dígitos", "red");
            return;
        }

        const data = new FormData(form);

        const res = await fetch("guardar_contacto.php", {
            method: "POST",
            body: data
        });

        const result = await res.json();

        if(result.status === "ok"){

            mostrarMensaje("✔ Mensaje enviado correctamente", "green");

            form.reset();

        } else {

            mostrarMensaje("❌ Error al enviar el mensaje", "red");
        }

    });


    function mostrarMensaje(texto, color){

        const msg = document.getElementById("contactMsg");

        msg.textContent = texto;
        msg.style.color = color;
        msg.style.opacity = "1";

        setTimeout(() => {

            msg.style.opacity = "0";

            setTimeout(() => {
                msg.textContent = "";
            }, 400);

        }, 4000);
    }

});