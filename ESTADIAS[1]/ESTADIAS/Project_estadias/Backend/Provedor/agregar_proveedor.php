<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);

header('Content-Type: application/json');
include '../conexionBD.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $nombre    = $_POST['nombre'] ?? '';
    $direccion = $_POST['direccion'] ?? '';
    $contacto  = $_POST['contacto'] ?? '';

    if (empty($nombre) || empty($direccion) || empty($contacto)) {
        echo json_encode(['success' => false, 'message' => 'Todos los campos son obligatorios']);
        exit;
    }

    $estatus = 1; // Activo por defecto

    $sql = "INSERT INTO proveedores (Nombre_proveedor, direccion, numero_contacto, estatus) VALUES (?, ?, ?, ?)";
    $stmt = $conn->prepare($sql);
    if (!$stmt) {
        echo json_encode(['success' => false, 'message' => 'Error en prepare: ' . $conn->error]);
        exit;
    }
    $stmt->bind_param("sssi", $nombre, $direccion, $contacto, $estatus);

    if ($stmt->execute()) {
        echo json_encode(['success' => true, 'message' => 'Proveedor agregado correctamente']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Error al agregar proveedor: ' . $stmt->error]);
    }

    $stmt->close();
    $conn->close();
} else {
    echo json_encode(['success' => false, 'message' => 'Método no permitido']);
}

?>