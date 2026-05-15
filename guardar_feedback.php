<?php

include "conexion.php";

header("Content-Type: application/json");


$rating = $_POST['rating'] ?? 0;
$comentario = $_POST['comentario'] ?? '';


if($rating <= 0){

    echo json_encode([
        "status" => "error",
        "msg" => "Rating inválido"
    ]);

    exit;
}


$stmt = $conexion->prepare("
    INSERT INTO feedback(rating, comentario)
    VALUES (?, ?)
");

$stmt->bind_param("is", $rating, $comentario);

if($stmt->execute()){

    echo json_encode([
        "status" => "ok"
    ]);

}else{

    echo json_encode([
        "status" => "error",
        "msg" => $stmt->error
    ]);
}
?>