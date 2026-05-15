let modal = document.getElementById("modalMensaje");
let btnsEliminar = document.getElementById("modalEliminar");
let contactos = [];
let datosFiltrados = [];

let pagina = 1;
let porPagina = 5;

async function cargarContactos(){

    const res = await fetch("contactos_api.php");
    contactos = await res.json();

    datosFiltrados = contactos;

    actualizarCards();

    renderTabla();
}

function renderTabla(){

    const tbody = document.getElementById("tbodyContactos");
    tbody.innerHTML = "";

    let inicio = (pagina - 1) * porPagina;
    let fin = inicio + porPagina;

    let datosPagina = datosFiltrados.slice(inicio, fin);

    datosPagina.forEach(row => {

        tbody.innerHTML += `
            <tr class="${row.estado == 0 ? 'no-leido' : ''}">

                <td>#${row.id}</td>
                <td>${row.nombre}</td>
                <td>${row.correo}</td>
                <td>${row.celular}</td>
                <td>${row.mensaje.substring(0,40)}...</td>
                <td>${row.fecha}</td>

                <td>
                    ${
                        row.estado == 0
                        ? '<span class="badge pendiente">No leído</span>'
                        : '<span class="badge leido">Leído</span>'
                    }
                </td>

                <td class="acciones">

                    <button class="btn-ver"
                        data-id="${row.id}"
                        data-nombre="${row.nombre}"
                        data-correo="${row.correo}"
                        data-celular="${row.celular}"
                        data-mensaje="${row.mensaje}"
                        data-estado="${row.estado}">
                        <i class="fa fa-eye"></i>
                    </button>

                    <button class="btn-eliminar"
                        onclick="abrirModalEliminar(${row.id})">
                        <i class="fa fa-trash"></i>
                    </button>

                </td>

            </tr>
        `;
    });

    activarEventos();
    actualizarPaginacion();
}

function actualizarCards(){

    let noLeidos = contactos.filter(c => c.estado == 0).length;
    let leidos = contactos.filter(c => c.estado == 1).length;

    document.getElementById("totalMensajes").textContent = contactos.length;
    document.getElementById("noLeidos").textContent = noLeidos;
    document.getElementById("leidos").textContent = leidos;
}


function activarEventos(){

    document.querySelectorAll(".btn-ver").forEach(btn => {

        btn.onclick = async () => {

            document.getElementById("mNombre").textContent = btn.dataset.nombre;
            document.getElementById("mCorreo").textContent = btn.dataset.correo;
            document.getElementById("mCelular").textContent = btn.dataset.celular;
            document.getElementById("mMensaje").textContent = btn.dataset.mensaje;

            document.getElementById("mEstado").textContent =
            btn.dataset.estado == 0 ? "No leído" : "Leído";

            document.getElementById("mEstado").className =
            btn.dataset.estado == 0 ? "badge pendiente" : "badge leido";

            modal.classList.add("active");

            await fetch("contactos_api.php", {
                method:"POST",
                headers:{
                    "Content-Type":"application/x-www-form-urlencoded"
                },
                body:`action=leer&id=${btn.dataset.id}`
            });

            cargarContactos();
        };

    });

}


document.querySelector(".cerrar").addEventListener("click", () => {
    modal.classList.remove("active");
});


let idEliminar = null;


function abrirModalEliminar(id){

    idEliminar = id;

    document.getElementById("modalEliminar")
    .classList.add("active");
}

function cerrarModalEliminar(){

    document.getElementById("modalEliminar")
    .classList.remove("active");
}


async function eliminarContacto(){

    let form = new FormData();

    form.append("action","eliminar");
    form.append("id",idEliminar);

    const res = await fetch("contactos_api.php",{
        method:"POST",
        body:form
    });

    const data = await res.json();

    cerrarModalEliminar();

    Swal.fire({
      icon:"success",
      title:"Eliminado",
      text:"Contacto eliminado correctamente",
      timer:1800,
      showConfirmButton:false
    });

    cargarContactos();
}

document.addEventListener("DOMContentLoaded", () => {

    document.getElementById("cancelarEliminar").onclick = cerrarModalEliminar;
    document.getElementById("confirmarEliminar").onclick = eliminarContacto;

});


document.getElementById("buscador").addEventListener("keyup", function(){

    const texto = this.value.toLowerCase();

    datosFiltrados = contactos.filter(contacto =>
        contacto.nombre.toLowerCase().includes(texto) ||
        contacto.correo.toLowerCase().includes(texto) ||
        contacto.celular.toLowerCase().includes(texto)
    );

    pagina = 1;

    renderTabla();
});


function actualizarPaginacion(){

    let totalPaginas = Math.ceil(datosFiltrados.length / porPagina);

    document.getElementById("paginaActual")
    .innerText = `Página ${pagina} de ${totalPaginas || 1}`;

    document.getElementById("btnPrev").disabled = pagina <= 1;

    document.getElementById("btnNext").disabled =
        pagina >= totalPaginas;
}

function paginaAnterior(){

    if(pagina > 1){
        pagina--;
        renderTabla();
    }
}

function paginaSiguiente(){

    let totalPaginas = Math.ceil(datosFiltrados.length / porPagina);

    if(pagina < totalPaginas){
        pagina++;
        renderTabla();
    }
}


document.getElementById("copyCorreo").addEventListener("click", function () {

    const correo = document.getElementById("mCorreo").innerText;
    const btn = this;

    navigator.clipboard.writeText(correo).then(() => {

        btn.classList.add("copied");

        btn.querySelector(".text").textContent = "Copiado";

        setTimeout(() => {
            btn.classList.remove("copied");
            btn.querySelector(".text").textContent = "Copiar";
        }, 1600);

    });
});

cargarContactos();