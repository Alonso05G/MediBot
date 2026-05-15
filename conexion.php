<?php
$conexion = new mysqli("localhost", "root", "123456", "chatbot_medico");

if ($conexion->connect_error) {
    die("Error de conexión: " . $conexion->connect_error);
}
?>