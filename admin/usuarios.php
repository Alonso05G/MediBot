<?php
session_start();

$css_extra = '<link rel="stylesheet" href="../css/usuarios.css?v=12">';
$js_extra  = '<script src="/MediBot/js/usuarios.js?v=6"></script>';

$titulo = "Usuarios";

$contenido = "

<div class='card-usuarios'>

    <button class='btn-primary' onclick='abrirModal()'>
        <i class=\"fa-solid fa-user-plus\"></i>
        Nuevo Usuario
    </button>

    <input type='text' id='buscador' placeholder='🔍 Buscar usuario...'>

    <div class='tabla-contenedor'>

        <table class='table-global' id='tablaUsuarios'>

            <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Correo</th>
                  <th>Rol</th>
                  <th>Estado</th>
                  <th>Fecha</th>
                  <th>Acciones</th>
                </tr>
            </thead>

            <tbody id='tbodyUsuarios'></tbody>

        </table>

    </div>

    <div class='paginacion'>

        <button id='prevUsuarios'>
          Anterior
        </button>

        <span id='paginaUsuarios'>1</span>

        <button id='nextUsuarios'>
          Siguiente
        </button>

    </div>

</div>


<div id='modalUsuario' class='modal'>

    <div class='modal-content'>

        <h3 id='modalTitulo'>Nuevo Usuario</h3>

        <input type='hidden' id='userId'>

        <input type='text' id='nombre' placeholder='Nombre'>

        <input type='email' id='correo' placeholder='Correo'>

        <div class='input-group'>
            <input type='password' id='password' placeholder='Contraseña'>
            <i class='fa fa-eye toggle-pass' onclick='togglePassword()'></i>
        </div>

        <div class='custom-select' id='selectRol'>

            <div class='select-selected'>
                Seleccionar rol
            </div>

            <div class='select-options'>

                <div data-value='admin'>
                    👑 Administrador
                </div>

                <div data-value='usuario'>
                    👤 Usuario
                </div>

            </div>

        </div>

        <input type='hidden' id='rol'>

        <div class='modal-actions'>

            <button onclick='guardarUsuario()' class='btn-save'>
                <i class='fa fa-save'></i>
                Actualizar
            </button>

            <button onclick='cerrarModal()' class='btn-cancel'>
                Cancelar
            </button>

        </div>
    </div>
</div>


<div id='modalEliminarUsuario' class='modal'>

    <div class='modal-content modal-delete'>

        <h3>🗑️ Eliminar Usuario</h3>

        <p>
            ¿Seguro que deseas eliminar este usuario?
        </p>

        <input type='hidden' id='deleteUserId'>

        <div class='modal-actions'>

            <button class='btn-delete' onclick='confirmarEliminarUsuario()'>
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