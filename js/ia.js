let pagina = 1;
const porPagina = 10;
let idEditar = null;
let idEliminar = null;


document.addEventListener("DOMContentLoaded", () => {

    cargarIA();

    document.getElementById("filtroFecha")
    .addEventListener("change", () => {
        pagina = 1;
        cargarIA();
    });

    document.getElementById("filtroCategoria")
    .addEventListener("change", () => {
        pagina = 1;
        cargarIA();
    });

    document.getElementById("buscadorIA")
    .addEventListener("input", () => {
        pagina = 1;
        cargarIA();
    });

    document.getElementById("prevIA")
    .addEventListener("click", () => {

        if(pagina > 1){
            pagina--;
            cargarIA();
        }
    });

    document.getElementById("nextIA")
    .addEventListener("click", () => {
        pagina++;
        cargarIA();
    });

});


function cargarIA(){

    let fecha = document.getElementById("filtroFecha").value;
    let categoria = document.getElementById("filtroCategoria").value;
    let buscar = document.getElementById("buscadorIA").value;

    let form = new FormData();

    form.append("action","list");
    form.append("pagina",pagina);
    form.append("fecha",fecha);
    form.append("categoria",categoria);
    form.append("buscar",buscar);

    fetch("../admin/ia_api.php",{
        method:"POST",
        body:form
    })
    .then(r => r.json())
    .then(res => {

        let data = res.data || [];
        let total = res.total || 0;

        let html = "";

        if(data.length === 0){

            html = `
            <tr>
                <td colspan="5" class="sin-registros">
                    No hay registros
                </td>
            </tr>`;
        }

        data.forEach(i => {

            html += `
            <tr>

                <td>${i.id}</td>

                <td class="texto-limitado"
                    title="${i.pregunta}">
                    ${i.pregunta}
                </td>

                <td>${i.categoria}</td>

                <td class="texto-limitado"
                    title="${i.respuesta}">
                    ${i.respuesta}
                </td>

                <td>

                    <div class="acciones">

                        <button class="btn-icon edit"
                        onclick='abrirModalEditar(
                            ${i.id},
                            ${JSON.stringify(i.pregunta)},
                            ${JSON.stringify(i.respuesta)},
                            ${JSON.stringify(i.categoria)}
                        )'>
                            <i class="fa fa-pen"></i>
                        </button>

                        <button class="btn-icon delete"
                        onclick="abrirModalEliminar(${i.id})">
                            <i class="fa fa-trash"></i>
                        </button>

                    </div>

                </td>

            </tr>`;
        });

        document.getElementById("listaIA").innerHTML = html;

        let totalPaginas = Math.ceil(total / porPagina) || 1;

        if(pagina > totalPaginas){
            pagina = totalPaginas;
        }

        document.getElementById("paginaIA").innerText =
        `Página ${pagina} de ${totalPaginas}`;

        document.getElementById("prevIA").disabled = pagina <= 1;

        document.getElementById("nextIA").disabled =
        pagina >= totalPaginas;

    });

}


function guardarIA(){

    let pregunta = document.getElementById("pregunta").value.trim();
    let respuesta = document.getElementById("respuesta").value.trim();
    let categoria = document.getElementById("categoria").value;

    if(
        pregunta === "" ||
        respuesta === "" ||
        categoria === ""
    ){
        Swal.fire({
          icon:"warning",
          title:"Campos incompletos",
          text:"Completa todos los campos"
        });
        return;
    }

    let btn = document.getElementById("btnGuardar");

    if(btn){
      btn.disabled = true;
      btn.innerHTML = "Guardando...";
    }

    let form = new FormData();

    form.append("action","create");
    form.append("pregunta",pregunta);
    form.append("respuesta",respuesta);
    form.append("categoria",categoria);

    fetch("../admin/ia_api.php",{
        method:"POST",
        body:form
    })
    .then(r => r.json())
    .then(res => {

        document.getElementById("pregunta").value = "";
        document.getElementById("respuesta").value = "";
        document.getElementById("categoria").value = "";

        if(btn){

          btn.disabled = false;

          btn.innerHTML = `
          <i class="fa fa-save"></i>
          Guardar`;
        }

        Swal.fire({
          icon:"success",
          title:"Guardado",
          text:"IA guardada correctamente",
          timer:1800,
          showConfirmButton:false
        });

        cargarIA();

    });

}


function abrirModalEditar(id,pregunta,respuesta,categoria){

    idEditar = id;

    document.getElementById("editPregunta").value = pregunta;
    document.getElementById("editRespuesta").value = respuesta;
    document.getElementById("editCategoria").value = categoria;

    document.getElementById("modalEditar")
    .classList.add("active");
}

function cerrarModalEditar(){

    document.getElementById("modalEditar")
    .classList.remove("active");
}


function actualizarIA(){

    let pregunta =
    document.getElementById("editPregunta")
    .value.trim();

    let respuesta =
    document.getElementById("editRespuesta")
    .value.trim();

    let categoria =
    document.getElementById("editCategoria")
    .value;

    if(
        pregunta === "" ||
        respuesta === "" ||
        categoria === ""
    ){
        Swal.fire({
          icon:"warning",
          title:"Campos incompletos",
          text:"Completa todos los campos"
        });
        return;
    }

    let form = new FormData();

    form.append("action","update");
    form.append("id",idEditar);
    form.append("pregunta",pregunta);
    form.append("respuesta",respuesta);
    form.append("categoria",categoria);

    fetch("../admin/ia_api.php",{
        method:"POST",
        body:form
    })
    .then(r => r.json())
    .then(() => {

        cerrarModalEditar();

        Swal.fire({
          icon:"success",
          title:"Actualizado",
          text:"Datos actualizados correctamente",
          timer:1800,
          showConfirmButton:false
        });

        cargarIA();

    });

}


function abrirModalEliminar(id){

    idEliminar = id;

    document.getElementById("modalEliminar")
    .classList.add("active");
}

function cerrarModalEliminar(){

    document.getElementById("modalEliminar")
    .classList.remove("active");
}


function eliminarIA(){

    let form = new FormData();

    form.append("action","delete");
    form.append("id",idEliminar);

    fetch("../admin/ia_api.php",{
        method:"POST",
        body:form
    })
    .then(r => r.json())
    .then(() => {

        cerrarModalEliminar();

        Swal.fire({
          icon:"success",
          title:"Eliminado",
          text:"Registro eliminado correctamente",
          timer:1800,
          showConfirmButton:false
        });

        cargarIA();

    });

}