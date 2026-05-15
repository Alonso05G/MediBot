<?php

ob_start();

header('Content-Type: application/json; charset=utf-8');

error_reporting(0);
ini_set('display_errors', 0);

include "../conexion.php";

$action = $_POST['action'] ?? '';


if($action == "list"){

    $sql = "SELECT id, nombre, correo, rol, estado, fecha FROM usuarios";
    $result = $conexion->query($sql);

    $data = [];

    while($row = $result->fetch_assoc()){
        $data[] = $row;
    }

    echo json_encode($data);
    exit;
}


if($action == "create"){

    $nombre = $_POST['nombre'];
    $correo = $_POST['correo'];
    $password = password_hash($_POST['password'], PASSWORD_DEFAULT);
    $rol = $_POST['rol'];

    $stmt = $conexion->prepare("INSERT INTO usuarios(nombre, correo, password, rol, estado) VALUES(?,?,?,?,1)");
    $stmt->bind_param("ssss", $nombre, $correo, $password, $rol);
    $stmt->execute();

    echo json_encode(["status"=>"ok"]);
    exit;
}


if($action == "update"){

    $id = $_POST['id'];
    $nombre = $_POST['nombre'];
    $correo = $_POST['correo'];
    $rol = $_POST['rol'];

    $stmt = $conexion->prepare("UPDATE usuarios SET nombre=?, correo=?, rol=? WHERE id=?");
    $stmt->bind_param("sssi", $nombre, $correo, $rol, $id);
    $stmt->execute();

    echo json_encode(["status"=>"ok"]);
    exit;
}


if($action == "delete"){

    $id = $_POST['id'];

    $stmt = $conexion->prepare("DELETE FROM usuarios WHERE id=?");
    $stmt->bind_param("i", $id);
    $stmt->execute();

    echo json_encode(["status"=>"ok"]);
    exit;
}


if($action == "toggle"){

    $id = $_POST['id'];

    $stmt = $conexion->prepare("UPDATE usuarios SET estado = IF(estado=1,0,1) WHERE id=?");
    $stmt->bind_param("i", $id);
    $stmt->execute();

    echo json_encode(["status"=>"ok"]);
    exit;
}

ob_end_flush();
?>