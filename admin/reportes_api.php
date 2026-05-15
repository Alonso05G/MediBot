<?php
include "../conexion.php";

header("Content-Type: application/json");

/* =========================
   EXPORTAR EXCEL
========================= */

if(isset($_GET['export']) && $_GET['export'] == 'excel'){

    $tipo = $_GET['tipo'] ?? 'general';

    $fecha = date("Y-m-d_H-i-s");

    $nombreArchivo = "Reporte_MediBot_$fecha.xls";

    header("Content-Type: application/vnd.ms-excel; charset=UTF-8");
    header("Content-Disposition: attachment; filename=$nombreArchivo");
    header("Pragma: no-cache");
    header("Expires: 0");

    echo "\xEF\xBB\xBF";

    echo "
    <html>
    <head>
        <meta charset='UTF-8'>
    </head>
    <body>
    ";

    echo "<table border='1'>";


    if($tipo == "general"){

        echo "
        <tr>
            <th>Tipo</th>
            <th>Descripción</th>
            <th>Fecha</th>
        </tr>";

        $u = $conexion->query("
            SELECT nombre, fecha
            FROM usuarios
            ORDER BY id DESC
        ");

        while($r = $u->fetch_assoc()){

            echo "
            <tr>
                <td>Usuario</td>
                <td>{$r['nombre']}</td>
                <td>{$r['fecha']}</td>
            </tr>";
        }

        $ia = $conexion->query("
            SELECT pregunta, fecha
            FROM conocimiento
            ORDER BY id DESC
        ");

        while($r = $ia->fetch_assoc()){

            echo "
            <tr>
                <td>IA</td>
                <td>{$r['pregunta']}</td>
                <td>{$r['fecha']}</td>
            </tr>";
        }

        $f = $conexion->query("
            SELECT comentario, fecha
            FROM feedback
            ORDER BY id DESC
        ");

        while($r = $f->fetch_assoc()){

            echo "
            <tr>
                <td>Feedback</td>
                <td>{$r['comentario']}</td>
                <td>{$r['fecha']}</td>
            </tr>";
        }
    }


    if($tipo == "usuarios"){

        echo "
        <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Correo</th>
            <th>Rol</th>
            <th>Estado</th>
            <th>Fecha</th>
        </tr>";

        $res = $conexion->query("
            SELECT id,nombre,correo,rol,estado,fecha
            FROM usuarios
            ORDER BY id DESC
        ");

        while($r = $res->fetch_assoc()){

            $estado = $r['estado'] == 1 ? 'Activo' : 'Inactivo';

            echo "
            <tr>
                <td>{$r['id']}</td>
                <td>{$r['nombre']}</td>
                <td>{$r['correo']}</td>
                <td>{$r['rol']}</td>
                <td>$estado</td>
                <td>{$r['fecha']}</td>
            </tr>";
        }
    }


    if($tipo == "ia"){

        echo "
        <tr>
            <th>ID</th>
            <th>Pregunta</th>
            <th>Categoría</th>
            <th>Fecha</th>
        </tr>";

        $res = $conexion->query("
            SELECT id,pregunta,categoria,fecha
            FROM conocimiento
            ORDER BY id DESC
        ");

        while($r = $res->fetch_assoc()){

            echo "
            <tr>
                <td>{$r['id']}</td>
                <td>{$r['pregunta']}</td>
                <td>{$r['categoria']}</td>
                <td>{$r['fecha']}</td>
            </tr>";
        }
    }


    if($tipo == "feedback"){

        echo "
        <tr>
            <th>ID</th>
            <th>Rating</th>
            <th>Comentario</th>
            <th>Fecha</th>
        </tr>";

        $res = $conexion->query("
            SELECT id,rating,comentario,fecha
            FROM feedback
            ORDER BY id DESC
        ");

        while($r = $res->fetch_assoc()){

            echo "
            <tr>
                <td>{$r['id']}</td>
                <td>{$r['rating']}</td>
                <td>{$r['comentario']}</td>
                <td>{$r['fecha']}</td>
            </tr>";
        }
    }

    echo "</table>";
    echo "</body></html>";

    exit;
}

$tipo = $_GET['tipo'] ?? 'general';

$data = [];


if($tipo == "general"){

    $u = $conexion->query("
        SELECT nombre, estado, fecha
        FROM usuarios
        ORDER BY id DESC
    ");

    while($r = $u->fetch_assoc()){

        $data[] = [
            "tipo" => "👥 Usuario",
            "descripcion" => $r['nombre'],
            "fecha" => $r['fecha'],
            "estado" => $r['estado']
        ];
    }

    $ia = $conexion->query("
        SELECT pregunta, fecha
        FROM conocimiento
        ORDER BY id DESC
    ");

    while($r = $ia->fetch_assoc()){

        $data[] = [
            "tipo" => "🤖 IA",
            "descripcion" => $r['pregunta'],
            "fecha" => $r['fecha']
        ];
    }

    $f = $conexion->query("
        SELECT comentario, fecha
        FROM feedback
        ORDER BY id DESC
    ");

    while($r = $f->fetch_assoc()){

        $data[] = [
            "tipo" => "⭐ Feedback",
            "descripcion" => $r['comentario'],
            "fecha" => $r['fecha']
        ];
    }

    echo json_encode($data);
    exit;
}


if($tipo == "usuarios"){

    $res = $conexion->query("
        SELECT id,nombre,correo,rol,estado,fecha
        FROM usuarios
        ORDER BY id DESC
    ");

    while($r = $res->fetch_assoc()){
        $data[] = $r;
    }

    echo json_encode($data);
    exit;
}


if($tipo == "ia"){

    $res = $conexion->query("
        SELECT id,pregunta,categoria,fecha
        FROM conocimiento
        ORDER BY id DESC
    ");

    while($r = $res->fetch_assoc()){
        $data[] = $r;
    }

    echo json_encode($data);
    exit;
}


if($tipo == "feedback"){

    $res = $conexion->query("
        SELECT id,rating,comentario,fecha
        FROM feedback
        ORDER BY id DESC
    ");

    while($r = $res->fetch_assoc()){
        $data[] = $r;
    }

    echo json_encode($data);
    exit;
}
?>