let reportesData = [];
let datosFiltrados = [];

let pagina = 1;
const porPagina = 10;


document.addEventListener("DOMContentLoaded", () => {

    cargarReportes();

    document
    .getElementById("buscarReporte")
    ?.addEventListener("input", filtrarTodo);

    document
    .getElementById("tipoReporte")
    ?.addEventListener("change", cargarReportes);

    document
    .getElementById("fechaInicio")
    ?.addEventListener("change", filtrarTodo);

    document
    .getElementById("fechaFin")
    ?.addEventListener("change", filtrarTodo);
});


function cargarReportes(){

    let tipo = document.getElementById("tipoReporte").value;

    fetch(`../admin/reportes_api.php?tipo=${tipo}`)
    .then(res => res.json())
    .then(data => {

        reportesData = data;

        actualizarCards(data);

        filtrarTodo();
    });
}


function filtrarTodo(){

    let texto = document
        .getElementById("buscarReporte")
        .value
        .toLowerCase();

    let inicio = document.getElementById("fechaInicio").value;
    let fin = document.getElementById("fechaFin").value;

    datosFiltrados = reportesData.filter(item => {

        let coincideTexto = JSON.stringify(item)
            .toLowerCase()
            .includes(texto);

        let fechaItem = (item.fecha || "").split(" ")[0];

        let coincideFecha = true;

        if(inicio && fechaItem < inicio){
            coincideFecha = false;
        }

        if(fin && fechaItem > fin){
            coincideFecha = false;
        }

        return coincideTexto && coincideFecha;
    });

    pagina = 1;

    renderTabla();
}


function renderTabla(){

    let tipo = document.getElementById("tipoReporte").value;

    let inicio = (pagina - 1) * porPagina;
    let fin = inicio + porPagina;

    let data = datosFiltrados.slice(inicio, fin);

    let thead = "";
    let html = "";

    
    if(tipo === "usuarios"){

        thead = `
        <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Correo</th>
            <th>Estado</th>
            <th>Fecha</th>
        </tr>`;

        data.forEach(r => {

            html += `
            <tr>
                <td>${r.id}</td>
                <td>${r.nombre}</td>
                <td>${r.correo}</td>
                <td>
                    <span class="${r.estado == 1 ? 'estado-activo' : 'estado-inactivo'}">

                        <span class="estado-dot 
                          ${r.estado == 1 ? 'dot-activo' : 'dot-inactivo'}">
                        </span>

                        ${r.estado == 1 ? 'Activo' : 'Inactivo'}

                    </span>
                </td>
                <td>${r.fecha ?? '-'}</td>
            </tr>`;
        });
    }

    else if(tipo === "ia"){

        thead = `
        <tr>
            <th>ID</th>
            <th>Pregunta</th>
            <th>Categoría</th>
            <th>Fecha</th>
        </tr>`;

        data.forEach(r => {

            html += `
            <tr>
                <td>${r.id}</td>
                <td>${r.pregunta}</td>
                <td>

                    ${
                      r.categoria === "sintomas"
                      ? "🩺 Síntomas"
                      : r.categoria === "enfermedades"
                      ? "🦠 Enfermedades"
                      : r.categoria === "tratamientos"
                      ? "💊 Tratamientos"
                      : "📚 General"
                    }

                </td>
                <td>${r.fecha ?? '-'}</td>
            </tr>`;
        });
    }

    else if(tipo === "feedback"){

        thead = `
        <tr>
            <th>ID</th>
            <th>Rating</th>
            <th>Comentario</th>
            <th>Fecha</th>
        </tr>`;

        data.forEach(r => {

            html += `
            <tr>
                <td>${r.id}</td>
                <td>${r.rating}</td>
                <td>${r.comentario}</td>
                <td>${r.fecha ?? '-'}</td>
            </tr>`;
        });
    }

    else{

        thead = `
        <tr>
            <th>Tipo</th>
            <th>Descripción</th>
            <th>Fecha</th>
        </tr>`;

        data.forEach(r => {

            html += `
            <tr>
                <td>${r.tipo}</td>
                <td>${r.descripcion ?? '-'}</td>
                <td>${r.fecha ?? '-'}</td>
            </tr>`;
        });
    }

    document.getElementById("theadReportes").innerHTML = thead;
    document.getElementById("tbodyReportes").innerHTML = html;

    actualizarPaginacion();
}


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


function actualizarCards(data){

    let tipo = document.getElementById("tipoReporte").value;


    document.getElementById("totalRegistros")
    .innerText = data.length;

    let hoy = new Date().toISOString().split("T")[0];

    let registrosHoy = data.filter(r =>
        (r.fecha || "").includes(hoy)
    ).length;

    document.getElementById("totalHoy")
    .innerText = registrosHoy;

    
    const cardActivos = document.getElementById("cardActivos");
    const cardInactivos = document.getElementById("cardInactivos");

    
    if(tipo === "general" || tipo === "usuarios"){

        cardActivos.style.display = "block";
        cardInactivos.style.display = "block";

        let activos = data.filter(r => r.estado == 1).length;

        let inactivos = data.filter(r => r.estado == 0).length;

        document.getElementById("totalActivos")
        .innerText = activos;

        document.getElementById("totalInactivos")
        .innerText = inactivos;

    }else{

        cardActivos.style.display = "none";
        cardInactivos.style.display = "none";
    }
}


function exportarExcel(){

    let tipo = document.getElementById("tipoReporte").value;

    window.location =
        `../admin/reportes_api.php?export=excel&tipo=${tipo}`;
}