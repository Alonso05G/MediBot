<?php
include "../conexion.php";

header('Content-Type: application/json');

$mensaje = strtolower(trim($_POST['mensaje'] ?? ''));

if($mensaje == ""){
    echo json_encode(["respuesta" => "Escribe algo"]);
    exit;
}

$sql = "SELECT * FROM conocimiento";
$result = $conexion->query($sql);

$mejorRespuesta = "No tengo una respuesta para eso aún 🤖";
$mejorScore = 0;

while($row = $result->fetch_assoc()){

    $pregunta = strtolower($row['pregunta']);

    similar_text($mensaje, $pregunta, $sim);

    $palabras1 = explode(" ", $mensaje);
    $palabras2 = explode(" ", $pregunta);

    $coinciden = array_intersect($palabras1, $palabras2);
    $score = $sim + (count($coinciden) * 10);

    if($score > $mejorScore){
        $mejorScore = $score;
        $mejorRespuesta = $row['respuesta'];
    }
}

if($mejorScore < 20){
    $mejorRespuesta = "No estoy seguro 🤔, intenta otra forma.";
}

echo json_encode([
    "respuesta" => $mejorRespuesta
]);