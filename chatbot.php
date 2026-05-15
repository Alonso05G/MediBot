<?php
include "conexion.php";

function corregirTexto(string $texto): string {

    $errores = [
        "tiengo" => "tengo",
        "fievr" => "fiebre",
        "dlor" => "dolor",
        "cabesa" => "cabeza",
        "tosss" => "tos"
    ];

    return strtr($texto, $errores);
}

if($_SERVER["REQUEST_METHOD"] === "POST"){

    header('Content-Type: application/json');
    session_start();

    $mensaje = strtolower(trim($_POST['mensaje'] ?? ''));
    $mensaje = corregirTexto($mensaje);


    $sql = "SELECT * FROM conocimiento 
            WHERE pregunta LIKE ? 
            ORDER BY ranking DESC 
            LIMIT 1";

    $busqueda = "%" . $mensaje . "%";

    $stmt = $conexion->prepare($sql);
    $stmt->bind_param("s", $busqueda);
    $stmt->execute();

    $result = $stmt->get_result();

    if($row = $result->fetch_assoc()){

        $id = $row['id'];

        
        $update = $conexion->prepare("
            UPDATE conocimiento 
            SET uso = uso + 1,
                ranking = ranking + 0.5
            WHERE id = ?
        ");
        $update->bind_param("i", $id);
        $update->execute();

        
        $stmtConv = $conexion->prepare("INSERT INTO conversaciones (mensaje, respuesta) VALUES (?, ?)");
        $stmtConv->bind_param("ss", $mensaje, $row['respuesta']);
        $stmtConv->execute();

        echo json_encode([
            "respuesta" => "🧠 " . $row['respuesta']
        ]);
        exit;
    }

    
    $respuesta = "";

    if(strpos($mensaje, "fiebre") !== false){
        $respuesta = "La fiebre suele indicar una infección. Es importante hidratarse y descansar.";
    }
    elseif(strpos($mensaje, "tos") !== false){
        $respuesta = "La tos puede ser seca o con flema. ¿Cómo es en tu caso?";
    }
    elseif(strpos($mensaje, "dolor de cabeza") !== false){
        $respuesta = "Puede deberse a estrés, deshidratación o falta de sueño.";
    }
    else{
        $respuestas = [
            "No tengo una respuesta aún 🤔, pero lo aprenderé pronto.",
            "Interesante, cuéntame más para ayudarte mejor.",
            "Podrías explicarme mejor tu situación?"
        ];

        $respuesta = $respuestas[array_rand($respuestas)];
    }

    
    $stmtConv = $conexion->prepare("INSERT INTO conversaciones (mensaje, respuesta) VALUES (?, ?)");
    $stmtConv->bind_param("ss", $mensaje, $respuesta);
    $stmtConv->execute();

    
    $stmtPendiente = $conexion->prepare("
        INSERT INTO preguntas_sin_respuesta (pregunta, veces)
        VALUES (?,1)
        ON DUPLICATE KEY UPDATE veces = veces + 1
    ");
    $stmtPendiente->bind_param("s", $mensaje);
    $stmtPendiente->execute();

    echo json_encode(["respuesta"=>$respuesta]);
    exit;
}
?>

<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>MediBot IA</title>
<link rel="stylesheet" href="css/chat.css">
</head>

<body>

<div class="chat-container">

    <div class="chat-header">
        <div class="header-left">
            <img src="img/robot.png" class="logo-bot">
            <span>MediBot</span>
        </div>

        <button class="btn-logout" onclick="abrirFeedback()">Salir</button>
    </div>

    <div id="chatBox" class="chat-box"></div>

    <div class="chat-input">
        <input type="text" id="input" placeholder="Escribe tu consulta médica...">
        <button onclick="enviarMensaje()">Enviar</button>
    </div>

</div>


<div id="modalFeedback" class="modal">
  <div class="modal-content">
    <span class="close-modal" onclick="cerrarModalFeedback()">✖</span>

    <h3>⭐ ¿Cómo fue tu experiencia?</h3>

    <div class="stars">
        <span onclick="setRating(1)">★</span>
        <span onclick="setRating(2)">★</span>
        <span onclick="setRating(3)">★</span>
        <span onclick="setRating(4)">★</span>
        <span onclick="setRating(5)">★</span>
    </div>

    <textarea id="comentario" placeholder="Comentario (opcional)"></textarea>

    <div class="modal-buttons">
        <button class="btn-save" onclick="enviarFeedback()">Enviar</button>
        <button class="btn-cancel" onclick="cerrarSesion()">Salir</button>
    </div>

    <div id="feedbackMsg"></div>

  </div>
</div>

<script src="js/chat.js"></script>
</body>
</html>