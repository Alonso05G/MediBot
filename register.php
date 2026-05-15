<?php
header('Content-Type: application/json');

error_reporting(E_ALL);
ini_set('display_errors', 1);

include "conexion.php";

$nombre = $_POST['nombre'] ?? '';
$correo = $_POST['correo'] ?? '';
$password = $_POST['password'] ?? '';

if($nombre == '' || $correo == '' || $password == ''){
    echo json_encode([
        "status"=>"error",
        "message"=>"Campos vacíos"
    ]);
    exit;
}

$hash = password_hash($password, PASSWORD_DEFAULT);


if(!$conexion){
    echo json_encode([
        "status"=>"error",
        "message"=>"Error conexión BD"
    ]);
    exit;
}


$check = $conexion->prepare("SELECT id FROM usuarios WHERE correo=?");
$check->bind_param("s", $correo);
$check->execute();
$result = $check->get_result();

if($result->num_rows > 0){
    echo json_encode([
        "status"=>"error",
        "message"=>"Correo ya registrado"
    ]);
    exit;
}


$stmt = $conexion->prepare("INSERT INTO usuarios (nombre, correo, password) VALUES (?, ?, ?)");
$stmt->bind_param("sss", $nombre, $correo, $hash);

if($stmt->execute()){
    echo json_encode(["status"=>"ok"]);
} else {
    echo json_encode([
        "status"=>"error",
        "message"=>$stmt->error
    ]);
}
?>