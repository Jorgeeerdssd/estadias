<?php
header('Content-Type: application/json; charset=utf-8');
include '../conexionBD.php';

$nombres             = $_POST['nombres'] ?? '';
$apellido_p          = $_POST['apellido_p'] ?? '';
$apellido_m          = $_POST['apellido_m'] ?? '';
$numero_celular      = $_POST['numero_celular'] ?? '';
$direccion           = $_POST['direccion'] ?? '';
$numero_seguro       = $_POST['numero_seguro'] ?? '';
$contacto_emergencia = $_POST['contacto_emergencia'] ?? '';
$rol                 = $_POST['rol'] ?? '';
$correo              = $_POST['correo'] ?? '';
$contrasenia         = $_POST['contrasenia'] ?? '';

if (empty($correo) || empty($contrasenia)) {
    echo json_encode(["success"=>false,"message"=>"Correo y contraseña son obligatorios"]);
    exit;
}

$hash = password_hash($contrasenia, PASSWORD_BCRYPT);

$sql = "INSERT INTO usuarios
        (nombres, apellido_p, apellido_m, numero_celular, direccion,
         numero_seguro, contacto_emergencia, rol, estatus, correo, contrasenia)
        VALUES (?,?,?,?,?,?,?,?,1,?,?)";

$stmt = $conn->prepare($sql);
$stmt->bind_param(
    "ssssssssss",
    $nombres, $apellido_p, $apellido_m, $numero_celular,
    $direccion, $numero_seguro, $contacto_emergencia,
    $rol, $correo, $hash
);

if ($stmt->execute()) {
    echo json_encode(["success"=>true,"message"=>"Usuario agregado correctamente"]);
} else {
    echo json_encode(["success"=>false,"message"=>"Error: ".$conn->error]);
}

$stmt->close();
$conn->close();
