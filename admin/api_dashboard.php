<?php
header("Content-Type: application/json");
include "../conexion.php";

if (!$conexion) {
    echo json_encode(["error" => "Error de conexión"]);
    exit;
}

$hoy = date("Y-m-d");
$ayer = date("Y-m-d", strtotime("-1 day"));

$hoyU = 0;
$ayerU = 0;

$sql = "SELECT COUNT(*) as total FROM usuarios WHERE DATE(created_at)='$hoy'";
$res = $conexion->query($sql);
if($res && $row = $res->fetch_assoc()){
    $hoyU = $row['total'];
}

$sql = "SELECT COUNT(*) as total FROM usuarios WHERE DATE(created_at)='$ayer'";
$res = $conexion->query($sql);
if($res && $row = $res->fetch_assoc()){
    $ayerU = $row['total'];
}

$growthUsuarios = ($ayerU > 0) ? (($hoyU - $ayerU) / $ayerU) * 100 : 0;


$usuarios = 0;

$sql = "SELECT COUNT(*) as total FROM usuarios";
$result = $conexion->query($sql);

if ($result && $row = $result->fetch_assoc()) {
    $usuarios = $row["total"];
}


$conversaciones = 0;

$sql = "SELECT COUNT(*) as total FROM conversaciones";
$result = $conexion->query($sql);

if ($result && $row = $result->fetch_assoc()) {
    $conversaciones = $row["total"];
}


$ratings = [0, 0, 0, 0, 0];
$feedback = [];
$suma = 0;
$totalRatings = 0;

$sql = "SELECT rating, comentario, fecha 
        FROM feedback 
        ORDER BY id DESC 
        LIMIT 10";
$result = $conexion->query($sql);

if ($result) {
    while ($row = $result->fetch_assoc()) {

        $rating = (int)$row["rating"];

        if ($rating >= 1 && $rating <= 5) {
            $ratings[$rating - 1]++;
            $suma += $rating;
            $totalRatings++;
        }

        $feedback[] = $row;
    }
}


$ratingPromedio = ($totalRatings > 0)
? round($suma / $totalRatings, 1)
: 0;


$fechas = [];
$totales = [];

$sql = "SELECT DATE(fecha) as dia, COUNT(*) as total 
        FROM conversaciones 
        GROUP BY dia 
        ORDER BY dia ASC";

$result = $conexion->query($sql);

while($row = $result->fetch_assoc()){
    $fechas[] = $row["dia"];
    $totales[] = $row["total"];
}

$fechas = [];
$totales = [];

$sql = "SELECT DATE(fecha) as dia, COUNT(*) as total 
        FROM conversaciones 
        GROUP BY dia 
        ORDER BY dia ASC";

$result = $conexion->query($sql);

while($row = $result->fetch_assoc()){
    $fechas[] = $row['dia'];
    $totales[] = (int)$row['total'];
}


echo json_encode([
    "usuarios" => $usuarios,
    "conversaciones" => $conversaciones,
    "rating" => $ratingPromedio,
    "growthUsuarios" => round($growthUsuarios),
    "ratings" => $ratings,
    "feedback" => $feedback,
    "fechas" => $fechas,
    "totales" => $totales
]);
?>