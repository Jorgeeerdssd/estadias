<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);

header('Content-Type: application/json');
include '../conexionBD.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $id = $_POST['id_herramienta'] ?? '';

    if (empty($id)) {
        echo json_encode(['success' => false, 'message' => 'El ID de la herramienta es obligatorio']);
        exit;
    }

    $sql = "UPDATE herramientas SET estatus = 0 WHERE id_herramienta = ?";
    $stmt = $conn->prepare($sql);

    if (!$stmt) {
        echo json_encode(['success' => false, 'message' => 'Error en prepare: ' . $conn->error]);
        exit;
    }

    $stmt->bind_param("i", $id);

    if ($stmt->execute()) {
        echo json_encode(['success' => true, 'message' => 'Herramienta eliminada correctamente']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Error al eliminar herramienta: ' . $stmt->error]);
    }

    $stmt->close();
    $conn->close();
} else {
    echo json_encode(['success' => false, 'message' => 'Método no permitido']);
}
?>
