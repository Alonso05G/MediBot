<?php
session_start();

$titulo = "Centro de Reportes";

$css_extra = '<link rel="stylesheet" href="../css/reportes.css?v=3">';
$js_extra  = '<script src="../js/reportes.js?v=7"></script>';

$contenido = "

<div class='reportes-container'>

    <div class='card-global filtros-reportes'>

        <input type='date' id='fechaInicio'>

        <input type='date' id='fechaFin'>

        <select id='tipoReporte' class='select-reporte'>
            <option value='general'>📊 General</option>
            <option value='usuarios'>👥 Usuarios</option>
            <option value='ia'>🤖 IA</option>
            <option value='feedback'>⭐ Feedback</option>
        </select>

        <input type='text' id='buscarReporte' placeholder='🔍 Buscar reporte...'>

        <div class='export-buttons'>

            <button class='btn-export excel' onclick='exportarExcel()'>
                <i class='fa fa-file-excel'></i>
                Excel
            </button>

        </div>
    </div>


    <div class='cards-grid'>

        <div class='card-global' id='cardRegistros'>

            <div class='card-icon'>
              <i class='fa-solid fa-database'></i>
            </div>

            <div class='card-info'>
              <h3 id='totalRegistros'>0</h3>
              <span>Total registros</span>
            </div>

        </div>

        <div class='card-global' id='cardHoy'>

            <div class='card-icon'>
              <i class='fa-solid fa-calendar-day'></i>
            </div>

            <div class='card-info'>
              <h3 id='totalHoy'>0</h3>
              <span>Registros hoy</span>
            </div>

        </div>

        <div class='card-global' id='cardActivos'>

            <div class='card-icon'>
              <i class='fa-solid fa-user-check'></i>
            </div>

            <div class='card-info'>
              <h3 id='totalActivos'>0</h3>
              <span>Activos</span>
            </div>

        </div>

        <div class='card-global' id='cardInactivos'>

            <div class='card-icon'>
              <i class='fa-solid fa-user-xmark'></i>
            </div>

            <div class='card-info'>
              <h3 id='totalInactivos'>0</h3>
              <span>Inactivos</span>
            </div>

        </div>

    </div>


    <div class='tabla-contenedor'>

        <table class='table-global' id='tablaReportes'>
            <thead id='theadReportes'></thead>
            <tbody id='tbodyReportes'></tbody>
        </table>

    </div>


    <div class='paginacion'>

        <button id='btnPrev' onclick='paginaAnterior()'>
            ← Anterior
        </button>

        <span id='paginaActual'>
            Página 1
        </span>

        <button id='btnNext' onclick='paginaSiguiente()'>
            Siguiente →
        </button>

    </div>
</div>

";

include "layout.php";
?>