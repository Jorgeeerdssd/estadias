<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);

header('Content-Type: application/json');
include '../conexionBD.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $id          = $_POST['id_herramienta'] ?? '';
    $clave       = $_POST['clave'] ?? null;
    $nombre      = $_POST['nombre_herramienta'] ?? null;
    $cantidad    = $_POST['cantidad'] ?? null;
    $descripcion = $_POST['descripcion'] ?? null;
    $precio      = $_POST['precio'] ?? null;
    $proveedor   = $_POST['proveedor'] ?? null;

    if (empty($id)) {
        echo json_encode(['success' => false, 'message' => 'El ID de la herramienta es obligatorio']);
        exit;
    }

    // Construir consulta dinámica
    $campos = [];
    $params = [];
    $tipos  = "";

    if (!empty($clave))       { $campos[] = "clave=?";              $params[] = $clave;       $tipos .= "s"; }
    if (!empty($nombre))      { $campos[] = "nombre_herramienta=?"; $params[] = $nombre;      $tipos .= "s"; }
    if (!empty($cantidad))    { $campos[] = "cantidad=?";           $params[] = $cantidad;    $tipos .= "i"; }
    if (!empty($descripcion)) { $campos[] = "descripcion=?";        $params[] = $descripcion; $tipos .= "s"; }
    if (!empty($precio))      { $campos[] = "precio=?";             $params[] = $precio;      $tipos .= "d"; }
    if (!empty($proveedor))   { $campos[] = "proveedor=?";          $params[] = $proveedor;   $tipos .= "i"; }

    if (empty($campos)) {
        echo json_encode(['success' => false, 'message' => 'No se enviaron campos para actualizar']);
        exit;
    }

    $sql = "UPDATE herramientas SET " . implode(", ", $campos) . " WHERE id_herramienta=?";
    $params[] = $id;
    $tipos .= "i";

    $stmt = $conn->prepare($sql);
    if (!$stmt) {
        echo json_encode(['success' => false, 'message' => 'Error en prepare: ' . $conn->error]);
        exit;
    }

    $stmt->bind_param($tipos, ...$params);

    if ($stmt->execute()) {
        echo json_encode(['success' => true, 'message' => 'Herramienta actualizada correctamente']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Error al actualizar herramienta: ' . $stmt->error]);
    }

    $stmt->close();
    $conn->close();
} else {
    echo json_encode(['success' => false, 'message' => 'Método no permitido']);
}
?>
