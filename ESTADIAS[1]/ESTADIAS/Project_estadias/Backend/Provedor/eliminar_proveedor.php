<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);

header('Content-Type: application/json');
include '../conexionBD.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $id = $_POST['id'] ?? '';

    // Validar que el ID sea un entero positivo
    if (!filter_var($id, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]])) {
        echo json_encode(['success' => false, 'message' => 'ID inválido']);
        exit;
    }

    // Borrado lógico: cambiar estatus a 0 (inactivo)
    $sql = "UPDATE proveedores SET estatus = 0 WHERE id_p = ?";
    $stmt = $conn->prepare($sql);
    if (!$stmt) {
        echo json_encode(['success' => false, 'message' => 'Error en prepare: ' . $conn->error]);
        exit;
    }

    $stmt->bind_param("i", $id);

    if ($stmt->execute()) {
        echo json_encode(['success' => true, 'message' => 'Proveedor marcado como inactivo']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Error al eliminar: ' . $stmt->error]);
    }

    $stmt->close();
    $conn->close();
} else {
    echo json_encode(['success' => false, 'message' => 'Método no permitido']);
}
