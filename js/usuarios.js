document.addEventListener("DOMContentLoaded", () => {

    cargarUsuarios();


    const buscador = document.getElementById("buscador");

    buscador.addEventListener("input", function(){

        let filtro = this.value.toLowerCase();

        let filas =
            document.querySelectorAll("#tbodyUsuarios tr");

        filas.forEach(fila => {

            let texto =
                fila.innerText.toLowerCase();

            fila.style.display =
                texto.includes(filtro) ? "" : "none";
        });
    });


    const passwordInput =
        document.getElementById("password");

    const icon =
        document.querySelector(".toggle-pass");

    if(passwordInput && icon){

        icon.style.display = "none";

        passwordInput.addEventListener("input", () => {

            icon.style.display =
                passwordInput.value.length > 0
                    ? "block"
                    : "none";
        });
    }


    const select =
        document.getElementById("selectRol");

    const selected =
        select.querySelector(".select-selected");

    const options =
        select.querySelector(".select-options");

    const hiddenInput =
        document.getElementById("rol");

    selected.addEventListener("click", () => {

        options.style.display =
            options.style.display === "block"
                ? "none"
                : "block";
    });

    options.querySelectorAll("div").forEach(opt => {

        opt.addEventListener("click", () => {

            selected.innerHTML = opt.innerHTML;

            hiddenInput.value = opt.dataset.value;

            options.style.display = "none";
        });
    });

    document.addEventListener("click", (e) => {

        if(!select.contains(e.target)){

            options.style.display = "none";
        }
    });
});


function cargarUsuarios(){

    let form = new FormData();

    form.append("action","list");

    fetch("../admin/usuarios_api.php",{
        method:"POST",
        body: form
    })
    .then(res => res.json())
    .then(data => {

        let html = "";

        data.forEach(u => {

            let estado = u.estado == 1
                ? `<span class="estado-activo">Activo</span>`
                : `<span class="estado-inactivo">Inactivo</span>`;

            html += `
            <tr>

                <td>${u.id}</td>

                <td class="texto-limitado">
                    ${u.nombre}
                </td>

                <td class="texto-limitado">
                    ${u.correo}
                </td>

                <td>${u.rol}</td>

                <td onclick="toggleEstado(${u.id})" style="cursor:pointer">
                    ${estado}
                </td>

                <td>${u.fecha ?? ''}</td>

                <td class="acciones">

                    <button
                        class="btn-icon edit"
                        onclick='abrirModalEditar(
                            ${u.id},
                            ${JSON.stringify(u.nombre)},
                            ${JSON.stringify(u.correo)},
                            ${JSON.stringify(u.rol)}
                        )'
                    >
                        <i class="fa-solid fa-pen"></i>
                    </button>

                    <button
                        class="btn-icon delete"
                        onclick="abrirModalEliminar(${u.id})"
                    >
                        <i class="fa-solid fa-trash"></i>
                    </button>

                </td>

            </tr>`;
        });

        document.getElementById("tbodyUsuarios").innerHTML = html;

        crearPaginacion({
            tableId:"tablaUsuarios",
            prevBtn:"prevUsuarios",
            nextBtn:"nextUsuarios",
            pageIndicator:"paginaUsuarios"
        });
    });
}


function abrirModal(){

    document.getElementById("modalUsuario")
        .style.display = "flex";

    document.getElementById("modalTitulo")
        .innerText = "👤/👑 Nuevo Usuario";

    document.getElementById("userId").value = "";
    document.getElementById("nombre").value = "";
    document.getElementById("correo").value = "";
    document.getElementById("password").value = "";
    document.getElementById("rol").value = "";

    document.querySelector(".select-selected")
        .innerText = "Seleccionar rol";
}


function abrirModalEditar(id, nombre, correo, rol){

    document.getElementById("modalUsuario")
        .style.display = "flex";

    document.getElementById("modalTitulo")
        .innerText = "✏️ Editar Usuario";

    document.getElementById("userId").value = id;

    document.getElementById("nombre").value = nombre;

    document.getElementById("correo").value = correo;

    document.getElementById("password").value = "";

    document.getElementById("rol").value = rol;

    const selected =
        document.querySelector(".select-selected");

    if(rol === "admin"){

        selected.innerHTML =
            "👑 Administrador";

    }else{

        selected.innerHTML =
            "👤 Usuario";
    }
}


function cerrarModal(){

    document.getElementById("modalUsuario")
        .style.display = "none";
}


function guardarUsuario(){

    let id =
        document.getElementById("userId").value;

    let nombre =
        document.getElementById("nombre").value.trim();

    let correo =
        document.getElementById("correo").value.trim();

    let password =
        document.getElementById("password").value.trim();

    let rol =
        document.getElementById("rol").value;


    if(nombre === ""){

        Swal.fire({
            icon:"warning",
            title:"Nombre requerido",
            text:"Ingresa el nombre del usuario",
            confirmButtonColor:"#6366f1",
            background: document.documentElement.classList.contains("dark")
                ? "#0f172a"
                : "#ffffff",
            color: document.documentElement.classList.contains("dark")
                ? "#ffffff"
                : "#0f172a"
        });

        return;
    }

    if(correo === ""){

        Swal.fire({
            icon:"warning",
            title:"Correo requerido",
            text:"Ingresa el correo del usuario",
            confirmButtonColor:"#6366f1",
            background: document.documentElement.classList.contains("dark")
                ? "#0f172a"
                : "#ffffff",
            color: document.documentElement.classList.contains("dark")
                ? "#ffffff"
                : "#0f172a"
        });

        return;
    }

    if(password === ""){

        Swal.fire({
            icon:"warning",
            title:"Contraseña requerida",
            text:"Ingresa una contraseña",
            confirmButtonColor:"#6366f1",
            background: document.documentElement.classList.contains("dark")
                ? "#0f172a"
                : "#ffffff",
            color: document.documentElement.classList.contains("dark")
                ? "#ffffff"
                : "#0f172a"
        });

        return;
    }

    if(rol === ""){

        Swal.fire({
            icon:"warning",
            title:"Rol requerido",
            text:"Selecciona un rol",
            confirmButtonColor:"#6366f1",
            background: document.documentElement.classList.contains("dark")
                ? "#0f172a"
                : "#ffffff",
            color: document.documentElement.classList.contains("dark")
                ? "#ffffff"
                : "#0f172a"
        });

        return;
    }

    Swal.fire({
        title: id
            ? "Actualizando usuario..."
            : "Creando usuario...",

        text:"Espera un momento",

        allowOutsideClick:false,

        didOpen: () => {
            Swal.showLoading();
        },

        confirmButtonColor:"#6366f1",

        background: document.documentElement.classList.contains("dark")
            ? "#0f172a"
            : "#ffffff",

        color: document.documentElement.classList.contains("dark")
            ? "#ffffff"
            : "#0f172a"
    });

    let form = new FormData();

    form.append("action", id ? "update" : "create");
    form.append("id", id);
    form.append("nombre", nombre);
    form.append("correo", correo);
    form.append("password", password);
    form.append("rol", rol);

    fetch("../admin/usuarios_api.php",{
        method:"POST",
        body:form
    })
    .then(res => res.json())
    .then(() => {

        cerrarModal();

        cargarUsuarios();

        Swal.fire({
            icon:"success",

            title: id
                ? "Usuario actualizado"
                : "Usuario creado",

            text: id
                ? "Los datos fueron actualizados correctamente"
                : "El usuario fue creado correctamente",

            timer:1800,
            showConfirmButton:false,

            background: document.documentElement.classList.contains("dark")
                ? "#0f172a"
                : "#ffffff",

            color: document.documentElement.classList.contains("dark")
                ? "#ffffff"
                : "#0f172a"
        });

    });

}


function abrirModalEliminar(id){

    document.getElementById("deleteUserId").value = id;

    document.getElementById("modalEliminarUsuario")
        .style.display = "flex";
}

function cerrarModalEliminar(){

    document.getElementById("modalEliminarUsuario")
        .style.display = "none";
}

function confirmarEliminarUsuario(){

    let id =
        document.getElementById("deleteUserId").value;

    let form = new FormData();

    form.append("action","delete");
    form.append("id",id);

    fetch("../admin/usuarios_api.php",{
        method:"POST",
        body:form
    })
    .then(res => res.json())
    .then(() => {

        cerrarModalEliminar();

        cargarUsuarios();

        Swal.fire({
          icon:"success",
          title:"Eliminado",
          text:"Usuario eliminado correctamente",
          timer:1800,
          showConfirmButton:false,

          background: document.documentElement.classList.contains("dark")
          ? "#0f172a"
          : "#ffffff",

          color: document.documentElement.classList.contains("dark")
          ? "#ffffff"
          : "#0f172a"
        });
    });
}


function togglePassword(){

    const input =
        document.getElementById("password");

    input.type =
        input.type === "password"
            ? "text"
            : "password";
}


function toggleEstado(id){

    let form = new FormData();

    form.append("action","toggle");
    form.append("id",id);

    fetch("../admin/usuarios_api.php",{
        method:"POST",
        body:form
    })
    .then(res => res.json())
    .then(() => {

        cargarUsuarios();

        Swal.fire({
          icon:"success",
          title:"Estado actualizado",
          text:"El estado del usuario fue actualizado",
          timer:1800,
          showConfirmButton:false,

          background: document.documentElement.classList.contains("dark")
          ? "#0f172a"
          : "#ffffff",

          color: document.documentElement.classList.contains("dark")
          ? "#ffffff"
          : "#0f172a" 
        });
    });
}


function toast(tipo, mensaje){

    const dark =
        document.documentElement.classList.contains("dark");

    Swal.fire({

        icon: tipo,

        title: mensaje,

        confirmButtonText: "Aceptar",

        confirmButtonColor: dark
            ? "#0ea5e9"
            : "#6366f1",

        background: dark
            ? "#0f172a"
            : "#ffffff",

        color: dark
            ? "#ffffff"
            : "#0f172a",

        customClass:{
            popup: dark
                ? "swal-dark"
                : "swal-light"
        }
    });
}