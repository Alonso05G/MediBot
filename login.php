<?php
header('Content-Type: application/json');
session_start();
include "conexion.php";

$correo = $_POST['correo'] ?? '';
$password = $_POST['password'] ?? '';


$stmt = $conexion->prepare("SELECT * FROM usuarios WHERE correo=?");
$stmt->bind_param("s", $correo);
$stmt->execute();

$result = $stmt->get_result();

if($result->num_rows > 0){

    $user = $result->fetch_assoc();

    
    if($user['estado'] == 0){
        echo json_encode([
            "status"=>"error",
            "message"=>"Cuenta inactiva. Contacta al administrador."
        ]);
        exit;
    }

    
    if(password_verify($password, $user['password'])){

        $_SESSION['usuario'] = $user['correo'];
        $_SESSION['rol'] = $user['rol'];

        echo json_encode([
            "status"=>"ok",
            "redirect"=> $user['rol']=="admin" 
                ? "/MediBot/admin/dashboard.php" 
                : "/MediBot/chatbot.php"
        ]);

    } else {
        echo json_encode([
            "status"=>"error",
            "message"=>"Contraseña incorrecta"
        ]);
    }

}else{
    echo json_encode([
        "status"=>"error",
        "message"=>"Usuario no encontrado"
    ]);
}
?>