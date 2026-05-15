<?php
session_start();

$titulo = "Panel Principal Admin";

ob_start();
?>

<div class="cards-grid">

    <div class="card-global" id="cardUsuarios">

        <div class="card-icon">
            <i class="fa-solid fa-users"></i>
        </div>

        <div class="card-info">
            <h3 id="usuarios">0</h3>
            <span>Usuarios</span>
        </div>

    </div>

    <div class="card-global" id="cardConversaciones">

        <div class="card-icon">
            <i class="fa-solid fa-comments"></i>
        </div>

        <div class="card-info">
            <h3 id="conversaciones">0</h3>
            <span>Conversaciones</span>
        </div>

    </div>

    <div class="card-global" id="cardRating">

        <div class="card-icon">
            <i class="fa-solid fa-star"></i>
        </div>

        <div class="card-info">
            <h3 id="rating">0</h3>
            <span>Rating</span>
        </div>

    </div>

</div>

<div class="charts-grid">

    <div class="chart-card">
        <h3>Consultas por día</h3>
        <canvas id="chartLine"></canvas>
    </div>

    <div class="chart-card">
        <h3>Valoraciones</h3>
        <canvas id="chartBar"></canvas>
    </div>

</div>

<h2 class="section-title">Feedback</h2>

<div class="tabla-contenedor">

    <table class="table-global" id="tablaFeedback">

        <thead>
            <tr>
                <th>Rating</th>
                <th>Comentario</th>
                <th>Fecha</th>
            </tr>
        </thead>

        <tbody id="feedback"></tbody>

    </table>

</div>

<div class="paginacion">
    <button id="prevFeedback">Anterior</button>
        <span id="paginaFeedback">1</span>
    <button id="nextFeedback">Siguiente</button>
</div>

<?php
$contenido = ob_get_clean();

$css_extra =
'<link rel="stylesheet" href="../css/dashboard.css?v=20">';

$js_extra = '
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
<script src="../js/dashboard.js?v=20"></script>
';

include "layout.php";
?>