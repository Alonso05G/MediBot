<?php

ob_start();

header('Content-Type: application/json; charset=utf-8');

error_reporting(0);
ini_set('display_errors', 0);

include "../conexion.php";

$action = $_POST['action'] ?? $_GET['action'] ?? "";


if ($action === "list") {

    $pagina = max(1, intval($_POST['pagina'] ?? 1));
    $limite = 10;
    $offset = ($pagina - 1) * $limite;

    $fecha = $_POST['fecha'] ?? '';
    $categoria = $_POST['categoria'] ?? '';
    $buscar = $_POST['buscar'] ?? '';

    $where = "WHERE 1=1";

    if ($fecha !== '') {
        $where .= " AND DATE(fecha) = '$fecha'";
    }

    if ($categoria !== '') {
        $where .= " AND categoria = '$categoria'";
    }

    if ($buscar !== '') {
        $where .= " AND pregunta LIKE '%$buscar%'";
    }

    $sql = "SELECT * FROM conocimiento $where ORDER BY id DESC LIMIT $limite OFFSET $offset";
    $result = $conexion->query($sql);

    $data = [];
    if ($result) {
        while ($row = $result->fetch_assoc()) {
            $data[] = $row;
        }
    }

    $total = $conexion->query("SELECT COUNT(*) as total FROM conocimiento $where");
    $total = $total ? $total->fetch_assoc()['total'] : 0;

    echo json_encode([
        "data" => $data,
        "total" => intval($total)
    ]);
    exit;
}


if ($action === "create") {

    $p = $_POST['pregunta'] ?? '';
    $r = $_POST['respuesta'] ?? '';
    $c = $_POST['categoria'] ?? '';

    $stmt = $conexion->prepare("
        INSERT INTO conocimiento(pregunta,respuesta,categoria)
        VALUES (?,?,?)
    ");

    $stmt->bind_param("sss", $p, $r, $c);
    $stmt->execute();

    echo json_encode(["status" => "ok"]);
    exit;
}


if ($action === "update") {

    $id = intval($_POST['id'] ?? 0);

    $p = $_POST['pregunta'] ?? '';
    $r = $_POST['respuesta'] ?? '';
    $c = $_POST['categoria'] ?? '';

    $stmt = $conexion->prepare("
        UPDATE conocimiento
        SET pregunta=?, respuesta=?, categoria=?
        WHERE id=?
    ");

    $stmt->bind_param("sssi", $p, $r, $c, $id);
    $stmt->execute();

    echo json_encode([
        "status" => "ok"
    ]);

    exit;
}


if ($action === "delete") {

    $id = intval($_POST['id'] ?? 0);

    $stmt = $conexion->prepare("DELETE FROM conocimiento WHERE id=?");
    $stmt->bind_param("i", $id);
    $stmt->execute();

    echo json_encode(["status" => "ok"]);
    exit;
}

echo json_encode([]);

ob_end_flush();