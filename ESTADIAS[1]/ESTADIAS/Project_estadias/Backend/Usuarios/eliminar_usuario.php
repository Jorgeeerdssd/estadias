<?php
header('Content-Type: application/json; charset=utf-8');
include '../conexionBD.php';

$id_u = $_POST['id_u'] ?? '';

if (!$id_u) {
    echo json_encode(["success"=>false,"message"=>"Falta el ID del usuario"]);
    exit;
}

$sql = "UPDATE usuarios SET estatus=0 WHERE id_u=?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $id_u);

if ($stmt->execute()) {
    echo json_encode(["success"=>true,"message"=>"Usuario eliminado (borrado lógico)"]);
} else {
    echo json_encode(["success"=>false,"message"=>"Error: ".$conn->error]);
}

$stmt->close();
$conn->close();
