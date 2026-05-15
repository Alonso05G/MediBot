<?php
if(!isset($titulo)) $titulo = "Panel";
?>

<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title><?= $titulo ?></title>

<link rel="stylesheet" href="../css/layout.css">

<?= $css_extra ?>

<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">

<script>
if(localStorage.getItem("dark") === "true"){
    document.documentElement.classList.add("dark");
}
</script>

</head>

<body>

<div class="container">

    <aside class="sidebar">
        <div class="logo">
            <img src="../img/robot.png">
            <span>MediBot</span>
        </div>

        <nav>
            <button class="menu-item" id="btnDashboard" onclick="irDashboard()">
              <i class="fa fa-chart-line"></i> Dashboard
            </button>

            <button class="menu-item" id="btnUsuarios" onclick="irUsuarios()">
              <i class="fa fa-users"></i> Usuarios
            </button>

            <button class="menu-item" id="btnIA" onclick="irIA()">
              <i class="fa fa-brain"></i> IA
            </button>

            <button class="menu-item" id="btnReportes" onclick="irReportes()">
              <i class="fa fa-file"></i> Reportes
            </button>

            <button class="menu-item" id="btnContactos" onclick="irContactos()">
              <i class="fa fa-envelope"></i> Contactos
            </button>
        </nav>

        <div class="bottom">
            <button id="btnDark" onclick="toggleDark()"><i class="fa fa-moon"></i> Modo Oscuro</button>
            <button onclick="logout()"><i class="fa fa-sign-out"></i> Salir</button>
        </div>
    </aside>

    <main class="main">
        <div class="header">
            <h1><?= $titulo ?></h1>
            <p>Sistema médico inteligente</p>
        </div>

        <?= $contenido ?? '' ?>
    </main>

</div>

<script src="../js/layout.js"></script>
<?= $js_extra ?? '' ?>
<script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>

</body>
</html>