<?php
session_start();

if(!isset($_SESSION['usuario']) || $_SESSION['rol'] != 'admin'){
    header("Location: login.php");
    exit;
}

$titulo = "Contactos";

ob_start();
?>

<div class="cards-grid">

    <div class="card-global" id="cardMensajes">

        <div class="card-icon">
            <i class="fa-solid fa-envelope"></i>
        </div>

        <div class="card-info">
            <h3 id="totalMensajes">0</h3>
            <span>Total mensajes</span>
        </div>

    </div>

    <div class="card-global" id="cardNoLeidos">

        <div class="card-icon">
            <i class="fa-solid fa-bell"></i>
        </div>

        <div class="card-info">
            <h3 id="noLeidos">0</h3>
            <span>No leídos</span>
        </div>

    </div>

    <div class="card-global" id="cardLeidos">

        <div class="card-icon">
            <i class="fa-solid fa-check-circle"></i>
        </div>

        <div class="card-info">
            <h3 id="leidos">0</h3>
            <span>Leídos</span>
        </div>

    </div>

</div>

<input type="text" id="buscador" placeholder="🔍 Buscar contacto...">

<div class="tabla-contenedor">

    <table class="table-global" id="tablaContactos">

        <thead>
            <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Correo</th>
                <th>Celular</th>
                <th>Mensaje</th>
                <th>Fecha</th>
                <th>Estado</th>
                <th>Acciones</th>
            </tr>
        </thead>

        <tbody id="tbodyContactos"></tbody>

    </table>

</div>

<div class="paginacion">

    <button id="btnPrev" onclick="paginaAnterior()">
        ← Anterior
    </button>

    <span id="paginaActual">
        Página 1
    </span>

    <button id="btnNext" onclick="paginaSiguiente()">
        Siguiente →
    </button>

</div>


<div class="modal" id="modalMensaje">

    <div class="modal-box modal-modern">

        <div class="modal-header">

            <h2>Mensaje Completo</h2>

            <span class="cerrar">&times;</span>

        </div>

        <div class="modal-status">
            <span id="mEstado" class="badge">Leído</span>
        </div>

        <div class="info-grid">

            <div class="info-item">
                <label><strong>Nombre:</strong></label>
                <p id="mNombre"></p>
            </div>

            <div class="info-item">
                <label><strong>Correo:</strong></label>
                <p>
                    <span id="mCorreo"></span>
                    <button id="copyCorreo" class="btn-copy">
                      <span class="text">Copiar</span>
                      <span class="icon">📋</span>
                    </button>
                </p>
            </div>

            <div class="info-item">
                <label><strong>Celular:</strong></label>
                <p id="mCelular"></p>
            </div>

        </div>

        <div class="mensaje-box" id="mMensaje"></div>

    </div>

</div>


<div class="modal" id="modalEliminar">

    <div class="modal-content">

        <h3>🗑️ Eliminar Contacto</h3>

        <p>¿Seguro que deseas eliminar este mensaje?</p>

        <input type="hidden" id="idEliminar">

        <div class="modal-actions">

            <button class="btn-delete" id="confirmarEliminar">
                Eliminar
            </button>

            <button class="btn-cancel" id="cancelarEliminar">
                Cancelar
            </button>

        </div>

    </div>

</div>

<?php
$contenido = ob_get_clean();

$css_extra = '<link rel="stylesheet" href="../css/contactos.css">';
$js_extra = '<script src="../js/contactos.js"></script>';

include "layout.php";
?>