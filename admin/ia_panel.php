<?php
session_start();

$titulo = "Entrenamiento IA";

$css_extra = '<link rel="stylesheet" href="../css/ia.css?v=5">';
$js_extra  = '<script src="../js/ia.js?v=6"></script>';

$contenido = "

<div class='card-ia'>

    <input type='text' id='pregunta' placeholder='Pregunta (ej: tengo fiebre)'>

    <textarea id='respuesta' placeholder='Respuesta'></textarea>

    <div class='ia-form-row'>

        <select id='categoria' class='select-categoria'>
          <option value=''>📂 Seleccionar categoria</option>
          <option value='sintomas'>🩺 Síntomas</option>
          <option value='enfermedades'>🦠 Enfermedades</option>
          <option value='tratamientos'>💊 Tratamientos</option>
          <option value='general'>📚 General</option>
        </select>

        <button id='btnGuardar'
          class='btn-primary'
          onclick='guardarIA()'>

          <i class='fa fa-save'></i>
          Guardar

        </button>

    </div>
</div>

<div class='card-ia'>

    <div class='ia-header'>
        <h3>🧠 Gestión de Entrenamiento IA</h3>

        <div class='filtros-ia'>
            <input type='date' id='filtroFecha'>
            <select id='filtroCategoria'>
                <option value=''>📂 Todas las categorías</option>
                <option value='sintomas'>🩺 Síntomas</option>
                <option value='enfermedades'>🦠 Enfermedades</option>
                <option value='tratamientos'>💊 Tratamientos</option>
                <option value='general'>📚 General</option>
            </select>

            <input type='text' id='buscadorIA' placeholder='🔍 Buscar pregunta...'>
        </div>
    </div>

    <div class='tabla-contenedor'>

        <table class='table-global' id='tablaIA'>
            <thead>
                <tr>
                  <th>ID</th>
                  <th>Pregunta</th>
                  <th>Categoría</th>
                  <th>Respuesta</th>
                  <th>Acciones</th>
                </tr>
            </thead>

            <tbody id='listaIA'></tbody>
        </table>

    </div>

    <div class='paginacion'>

        <button id='prevIA'>⬅ Anterior</button>
            <span id='paginaIA'>Página 1 de 1</span>
        <button id='nextIA'>Siguiente ➡</button>

    </div>

</div>


<div class='modal' id='modalEditar'>

    <div class='modal-content'>

        <h3>✏️ Editar Entrenamiento</h3>

        <input type='text' id='editPregunta' placeholder='Pregunta'>

        <textarea id='editRespuesta' placeholder='Respuesta'></textarea>

        <select id='editCategoria'>

            <option value=''>
                📂 Seleccionar categoría
            </option>

            <option value='sintomas'>
                🩺 Síntomas
            </option>

            <option value='enfermedades'>
                🦠 Enfermedades
            </option>

            <option value='tratamientos'>
                💊 Tratamientos
            </option>

            <option value='general'>
                📚 General
            </option>

        </select>

        <div class='modal-actions'>

            <button class='btn-save' onclick='actualizarIA()'>
                <i class='fa fa-save'></i>
                Actualizar
            </button>

            <button class='btn-cancel' onclick='cerrarModalEditar()'>
                Cancelar
            </button>

        </div>
    </div>
</div>


<div class='modal' id='modalEliminar'>

    <div class='modal-content'>

        <h3>🗑️ Eliminar Registro</h3>

        <p>
            ¿Seguro que deseas eliminar este entrenamiento?
        </p>

        <div class='modal-actions'>

            <button class='btn-delete' onclick='eliminarIA()'>
                Eliminar
            </button>

            <button class='btn-cancel' onclick='cerrarModalEliminar()'>
                Cancelar
            </button>

        </div>
    </div>
</div>

";

include "layout.php";
?>