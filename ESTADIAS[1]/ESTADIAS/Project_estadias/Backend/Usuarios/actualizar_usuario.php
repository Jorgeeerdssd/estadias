<?php
header('Content-Type: application/json; charset=utf-8');
include '../conexionBD.php';

$id_u = $_POST['id_u'] ?? '';

if (empty($id_u)) {
    echo json_encode(["success" => false, "message" => "Falta el ID del usuario"]);
    exit;
}

$campos = [
    'nombres', 'apellido_p', 'apellido_m',
    'numero_celular', 'direccion', 'numero_seguro',
    'contacto_emergencia', 'rol', 'estatus',
    'correo', 'contraseña'
];

$set = [];
$valores = [];
$tipos = '';

foreach ($campos as $c) {
    if (isset($_POST[$c]) && $_POST[$c] !== '') {
        if ($c === 'estatus') {
            $set[] = "`$c`=?";
            $valores[] = (int)$_POST[$c];
            $tipos .= 'i';
        } else {
            $set[] = "`$c`=?";
            $valores[] = $_POST[$c];   // se guarda tal cual, sin hash
            $tipos .= 's';
        }
    }
}

if (empty($set)) {
    echo json_encode(["success" => false, "message" => "No se envió ningún campo para actualizar"]);
    exit;
}

$sql = "UPDATE usuarios SET " . implode(', ', $set) . " WHERE id_u=?";
$valores[] = $id_u;
$tipos .= 'i';

$stmt = $conn->prepare($sql);
$stmt->bind_param($tipos, ...$valores);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "Usuario actualizado correctamente"]);
} else {
    echo json_encode(["success" => false, "message" => "Error: " . $conn->error]);
}

$stmt->close();
$conn->close();
