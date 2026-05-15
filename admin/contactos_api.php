<?php
include "../conexion.php";

header("Content-Type: application/json");

$action = $_POST['action'] ?? $_GET['action'] ?? 'listar';


if ($action == "listar") {

    $result = $conexion->query("SELECT * FROM contactos ORDER BY fecha DESC");

    $data = [];

    while ($row = $result->fetch_assoc()) {
        $data[] = $row;
    }

    echo json_encode($data);
    exit;
}


if ($action == "leer") {

    $id = $_POST['id'] ?? null;

    if (!$id) {
        echo json_encode(["status" => "error", "msg" => "ID requerido"]);
        exit;
    }

    $stmt = $conexion->prepare("UPDATE contactos SET estado = 1 WHERE id = ?");
    $stmt->bind_param("i", $id);
    $stmt->execute();

    echo json_encode(["status" => "ok"]);
    exit;
}


if ($action == "eliminar") {

    $id = $_POST['id'] ?? null;

    if (!$id) {
        echo json_encode(["status" => "error", "msg" => "ID requerido"]);
        exit;
    }

    $stmt = $conexion->prepare("DELETE FROM contactos WHERE id = ?");
    $stmt->bind_param("i", $id);
    $stmt->execute();

    echo json_encode(["status" => "ok"]);
    exit;
}


echo json_encode([
    "status" => "error",
    "msg" => "Acción no válida"
]);
exit;