<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);

header('Content-Type: application/json');
include '../conexionBD.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $clave       = $_POST['clave'] ?? '';
    $nombre      = $_POST['nombre_herramienta'] ?? '';
    $cantidad    = $_POST['cantidad'] ?? '';
    $descripcion = $_POST['descripcion'] ?? '';
    $precio      = $_POST['precio'] ?? '';
    $proveedor   = $_POST['proveedor'] ?? '';

    // Validación básica
    if (empty($clave) || empty($nombre) || empty($cantidad) || empty($descripcion) || empty($precio) || empty($proveedor)) {
        echo json_encode(['success' => false, 'message' => 'Todos los campos son obligatorios']);
        exit;
    }

    $estatus = 1; // Activo por defecto

    $sql = "INSERT INTO herramientas (clave, nombre_herramienta, cantidad, descripcion, precio, proveedor, estatus) 
            VALUES (?, ?, ?, ?, ?, ?, ?)";
    $stmt = $conn->prepare($sql);

    if (!$stmt) {
        echo json_encode(['success' => false, 'message' => 'Error en prepare: ' . $conn->error]);
        exit;
    }

    // cantidad es INT, precio es FLOAT, proveedor es INT, estatus es TINYINT
    $stmt->bind_param("ssisdii", $clave, $nombre, $cantidad, $descripcion, $precio, $proveedor, $estatus);

    if ($stmt->execute()) {
        echo json_encode(['success' => true, 'message' => 'Herramienta agregada correctamente']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Error al agregar herramienta: ' . $stmt->error]);
    }

    $stmt->close();
    $conn->close();
} else {
    echo json_encode(['success' => false, 'message' => 'Método no permitido']);
}
?>
