<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);

header('Content-Type: application/json');
include '../conexionBD.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $id        = $_POST['id'] ?? '';
    $nombre    = trim($_POST['nombre'] ?? '');
    $direccion = trim($_POST['direccion'] ?? '');
    $contacto  = trim($_POST['contacto'] ?? '');

    // Validar ID
    if (!filter_var($id, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]])) {
        echo json_encode(['success' => false, 'message' => 'ID inválido']);
        exit;
    }

    // Construir consulta solo con los campos enviados
    $campos = [];
    $params = [];
    $tipos  = '';

    if ($nombre !== '') {
        $campos[] = "Nombre_proveedor = ?";
        $params[] = $nombre;
        $tipos   .= 's';
    }
    if ($direccion !== '') {
        $campos[] = "direccion = ?";
        $params[] = $direccion;
        $tipos   .= 's';
    }
    if ($contacto !== '') {
        $campos[] = "numero_contacto = ?";
        $params[] = $contacto;
        $tipos   .= 's';
    }

    if (empty($campos)) {
        echo json_encode(['success' => false, 'message' => 'No hay datos para actualizar']);
        exit;
    }

    $sql = "UPDATE proveedores SET " . implode(', ', $campos) . " WHERE id_p = ?";
    $stmt = $conn->prepare($sql);
    if (!$stmt) {
        echo json_encode(['success' => false, 'message' => 'Error en prepare: ' . $conn->error]);
        exit;
    }

    $tipos .= 'i';          // tipo para id
    $params[] = $id;        // último parámetro es el id
    $stmt->bind_param($tipos, ...$params);

    if ($stmt->execute()) {
        echo json_encode(['success' => true, 'message' => 'Proveedor actualizado correctamente']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Error al actualizar: ' . $stmt->error]);
    }

    $stmt->close();
    $conn->close();
} else {
    echo json_encode(['success' => false, 'message' => 'Método no permitido']);
}
