<?php
header('Content-Type: application/json; charset=utf-8');
mysqli_report(MYSQLI_REPORT_OFF);
include '../conexionBD.php';

$usuarios = [];
$sql = "SELECT id_u, nombres, apellido_p, apellido_m, numero_celular, direccion,
               numero_seguro, contacto_emergencia, rol, estatus, correo
        FROM usuarios";

if ($result = $conn->query($sql)) {
    while ($row = $result->fetch_assoc()) {
        $usuarios[] = $row;
    }
    echo json_encode($usuarios, JSON_UNESCAPED_UNICODE);
    $result->free();
} else {
    echo json_encode([
        "success"=>false,
        "message"=>"Error en la consulta SQL",
        "error"=>$conn->error
    ], JSON_UNESCAPED_UNICODE);
}

$conn->close();
