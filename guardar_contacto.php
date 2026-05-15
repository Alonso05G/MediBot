<?php
include "conexion.php";

$nombre = $_POST['nombre'] ?? '';
$correo = $_POST['correo'] ?? '';
$celular = $_POST['celular'] ?? '';
$mensaje = $_POST['mensaje'] ?? '';

$stmt = $conexion->prepare("INSERT INTO contactos (nombre, correo, celular, mensaje) VALUES (?, ?, ?, ?)");
$stmt->bind_param("ssss", $nombre, $correo, $celular, $mensaje);

if($stmt->execute()){
    echo json_encode(["status"=>"ok"]);
} else {
    echo json_encode(["status"=>"error"]);
}
?>